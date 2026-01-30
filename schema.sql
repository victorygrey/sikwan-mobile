-- Create tables for SIKWAN (Sistem Informasi Karyawan)

-- 1. Profiles (extending Auth Users)
CREATE TABLE profiles (
    id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    employee_id TEXT UNIQUE NOT NULL,
    role TEXT NOT NULL DEFAULT 'Staff',
    division TEXT NOT NULL,
    is_marketing BOOLEAN DEFAULT FALSE,
    photo_url TEXT,
    created_at TIMESTAMP
    WITH
        TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP
    WITH
        TIME ZONE DEFAULT NOW()
);

-- 2. Attendance Records
CREATE TABLE attendance (
    id UUID DEFAULT gen_random_uuid () PRIMARY KEY,
    user_id UUID REFERENCES profiles (id) ON DELETE CASCADE NOT NULL,
    date DATE DEFAULT CURRENT_DATE NOT NULL,
    check_in TIME,
    check_out TIME,
    latitude DOUBLE PRECISION,
    longitude DOUBLE PRECISION,
    status TEXT CHECK (
        status IN ('present', 'absent', 'late')
    ) NOT NULL DEFAULT 'present',
    is_lend BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP
    WITH
        TIME ZONE DEFAULT NOW()
);

-- 3. Leave Requests
CREATE TABLE leave_requests (
    id UUID DEFAULT gen_random_uuid () PRIMARY KEY,
    user_id UUID REFERENCES profiles (id) ON DELETE CASCADE NOT NULL,
    user_name TEXT NOT NULL,
    type TEXT CHECK (
        type IN ('sick', 'leave', 'permit')
    ) NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    reason TEXT,
    status TEXT CHECK (
        status IN (
            'pending',
            'approved',
            'rejected'
        )
    ) DEFAULT 'pending',
    created_at TIMESTAMP
    WITH
        TIME ZONE DEFAULT NOW()
);

-- 4. Overtime Requests
CREATE TABLE overtime_requests (
    id UUID DEFAULT gen_random_uuid () PRIMARY KEY,
    user_id UUID REFERENCES profiles (id) ON DELETE CASCADE NOT NULL,
    user_name TEXT NOT NULL,
    date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    description TEXT,
    status TEXT CHECK (
        status IN (
            'pending',
            'approved',
            'rejected'
        )
    ) DEFAULT 'pending',
    created_at TIMESTAMP
    WITH
        TIME ZONE DEFAULT NOW()
);

-- 5. Client Visits (Marketing)
CREATE TABLE client_visits (
    id UUID DEFAULT gen_random_uuid () PRIMARY KEY,
    user_id UUID REFERENCES profiles (id) ON DELETE CASCADE NOT NULL,
    user_name TEXT NOT NULL,
    client_name TEXT NOT NULL,
    purpose TEXT,
    location TEXT,
    date DATE DEFAULT CURRENT_DATE NOT NULL,
    status TEXT CHECK (
        status IN (
            'pending',
            'approved',
            'rejected'
        )
    ) DEFAULT 'pending',
    created_at TIMESTAMP
    WITH
        TIME ZONE DEFAULT NOW()
);

-- 6. Timesheets
CREATE TABLE timesheets (
    id UUID DEFAULT gen_random_uuid () PRIMARY KEY,
    user_id UUID REFERENCES profiles (id) ON DELETE CASCADE NOT NULL,
    type TEXT CHECK (type IN ('daily', 'monthly')) NOT NULL,
    tasks JSONB NOT NULL DEFAULT '[]',
    date DATE DEFAULT CURRENT_DATE NOT NULL,
    status TEXT CHECK (
        status IN (
            'pending',
            'approved',
            'rejected'
        )
    ) DEFAULT 'pending',
    created_at TIMESTAMP
    WITH
        TIME ZONE DEFAULT NOW()
);

-- Enable RLS (Row Level Security)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

ALTER TABLE attendance ENABLE ROW LEVEL SECURITY;

ALTER TABLE leave_requests ENABLE ROW LEVEL SECURITY;

ALTER TABLE overtime_requests ENABLE ROW LEVEL SECURITY;

ALTER TABLE client_visits ENABLE ROW LEVEL SECURITY;

ALTER TABLE timesheets ENABLE ROW LEVEL SECURITY;

-- 1. PROFILES POLICIES
-- Everyone can read profiles (needed for user info lookup)
CREATE POLICY "Profiles are viewable by everyone authenticated" ON profiles FOR
SELECT TO authenticated USING (true);

-- Users can only update their own profile
CREATE POLICY "Users can update own profile" ON profiles FOR
UPDATE USING (auth.uid () = id);

-- Only Admins can insert new profiles (handled by public generic insert for now to allow initial registration,
-- ideally restricted to service_role or admin check)
CREATE POLICY "Enable insert for authenticated users only" ON profiles FOR
INSERT
    TO authenticated
WITH
    CHECK (true);
-- In production, restrict this!

-- 2. ATTENDANCE POLICIES
-- Users see their own attendance, Admins/Managers see all
CREATE POLICY "Users view own attendance" ON attendance FOR
SELECT TO authenticated USING (
        auth.uid () = user_id
        OR EXISTS (
            SELECT 1
            FROM profiles
            WHERE
                id = auth.uid ()
                AND role IN ('Administrator', 'Manager')
        )
    );

-- Users insert their own attendance
CREATE POLICY "Users insert own attendance" ON attendance FOR
INSERT
    TO authenticated
WITH
    CHECK (auth.uid () = user_id);

-- Users update their own attendance (e.g. checkout)
CREATE POLICY "Users update own attendance" ON attendance FOR
UPDATE TO authenticated USING (auth.uid () = user_id);

-- 3. LEAVE REQUESTS POLICIES
-- Users see own, Admins/Managers see all
CREATE POLICY "Read leave requests" ON leave_requests FOR
SELECT TO authenticated USING (
        auth.uid () = user_id
        OR EXISTS (
            SELECT 1
            FROM profiles
            WHERE
                id = auth.uid ()
                AND role IN ('Administrator', 'Manager')
        )
    );

-- Users create own requests
CREATE POLICY "Insert leave requests" ON leave_requests FOR
INSERT
    TO authenticated
WITH
    CHECK (auth.uid () = user_id);

-- Users can update own pending requests
CREATE POLICY "Update own leave requests" ON leave_requests FOR
UPDATE USING (auth.uid () = user_id);

-- Admins/Managers can update status (Approve/Reject)
-- Solusi: Policy UPDATE yang mengizinkan User ROLE Manager/Admin untuk update row apapun
CREATE POLICY "Admins/Managers update leave status" ON leave_requests FOR
UPDATE TO authenticated USING (
    EXISTS (
        SELECT 1
        FROM profiles
        WHERE
            id = auth.uid ()
            AND role IN ('Administrator', 'Manager')
    )
);

-- 4. OVERTIME REQUESTS POLICIES
CREATE POLICY "Read overtime requests" ON overtime_requests FOR
SELECT TO authenticated USING (
        auth.uid () = user_id
        OR EXISTS (
            SELECT 1
            FROM profiles
            WHERE
                id = auth.uid ()
                AND role IN ('Administrator', 'Manager')
        )
    );

CREATE POLICY "Insert overtime requests" ON overtime_requests FOR
INSERT
    TO authenticated
WITH
    CHECK (auth.uid () = user_id);

CREATE POLICY "Update own or Admin update" ON overtime_requests FOR
UPDATE TO authenticated USING (
    auth.uid () = user_id
    OR EXISTS (
        SELECT 1
        FROM profiles
        WHERE
            id = auth.uid ()
            AND role IN ('Administrator', 'Manager')
    )
);

-- 5. CLIENT VISITS POLICIES
CREATE POLICY "Read client visits" ON client_visits FOR
SELECT TO authenticated USING (
        auth.uid () = user_id
        OR EXISTS (
            SELECT 1
            FROM profiles
            WHERE
                id = auth.uid ()
                AND role IN ('Administrator', 'Manager')
        )
    );

CREATE POLICY "Insert client visits" ON client_visits FOR
INSERT
    TO authenticated
WITH
    CHECK (auth.uid () = user_id);

CREATE POLICY "Update visits" ON client_visits FOR
UPDATE TO authenticated USING (
    auth.uid () = user_id
    OR EXISTS (
        SELECT 1
        FROM profiles
        WHERE
            id = auth.uid ()
            AND role IN ('Administrator', 'Manager')
    )
);

-- 6. TIMESHEETS POLICIES
CREATE POLICY "Read timesheets" ON timesheets FOR
SELECT TO authenticated USING (
        auth.uid () = user_id
        OR EXISTS (
            SELECT 1
            FROM profiles
            WHERE
                id = auth.uid ()
                AND role IN ('Administrator', 'Manager')
        )
    );

CREATE POLICY "Insert timesheets" ON timesheets FOR
INSERT
    TO authenticated
WITH
    CHECK (auth.uid () = user_id);

CREATE POLICY "Update timesheets" ON timesheets FOR
UPDATE TO authenticated USING (
    auth.uid () = user_id
    OR EXISTS (
        SELECT 1
        FROM profiles
        WHERE
            id = auth.uid ()
            AND role IN ('Administrator', 'Manager')
    )
);

-- ============================================
-- SEED DATA (Data Awal)
-- ============================================
-- PENTING: Jalankan ini SETELAH membuat user di Supabase Auth Dashboard
-- Password untuk semua user: karyawan123

-- Catatan: Ganti UUID di bawah dengan UUID yang sebenarnya dari auth.users setelah registrasi manual
-- Atau gunakan Supabase Dashboard untuk membuat user dengan email di bawah, lalu jalankan INSERT profiles

-- Contoh cara mendapatkan UUID:
-- 1. Buat user di Supabase Auth Dashboard dengan email admin@sikwan.com
-- 2. Copy UUID dari auth.users
-- 3. Ganti 'USER_UUID_HERE' dengan UUID tersebut

-- ALTERNATIF: Gunakan function untuk auto-create users (recommended)
-- Jalankan function ini terlebih dahulu:

CREATE OR REPLACE FUNCTION create_user_with_profile(
  p_email TEXT,
  p_password TEXT,
  p_name TEXT,
  p_employee_id TEXT,
  p_role TEXT,
  p_division TEXT,
  p_is_marketing BOOLEAN DEFAULT FALSE
)
RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  new_user_id UUID;
BEGIN
  -- Note: This function requires admin privileges
  -- In production, use Supabase Admin API or Dashboard to create users
  
  -- For now, we'll just insert into profiles table
  -- You need to create auth.users manually first
  
  RAISE NOTICE 'Please create user % manually in Supabase Auth Dashboard first', p_email;
  RETURN NULL;
END;
$$;

-- ============================================
-- SEED DATA - PROFILES
-- ============================================
-- Setelah membuat user di Auth Dashboard, jalankan INSERT ini dengan UUID yang benar

-- INSTRUKSI:
-- 1. Buka Supabase Dashboard > Authentication > Users
-- 2. Klik "Add User" untuk setiap email di bawah
-- 3. Email: sesuai list, Password: karyawan123
-- 4. Copy UUID yang ter-generate
-- 5. Jalankan INSERT profiles dengan UUID tersebut

-- Contoh INSERT (ganti UUID dengan yang sebenarnya):
/*
-- 1. ADMINISTRATOR
INSERT INTO profiles (id, name, email, employee_id, role, division, is_marketing)
VALUES 
('PASTE_UUID_HERE', 'Admin Utama', 'admin@sikwan.com', 'EMP001', 'Administrator', 'IT (Administrator)', false);

-- 2. IT Division
INSERT INTO profiles (id, name, email, employee_id, role, division, is_marketing)
VALUES 
('PASTE_UUID_HERE', 'Budi Santoso', 'budi.it@sikwan.com', 'EMP002', 'Manager', 'IT (Administrator)', false),
('PASTE_UUID_HERE', 'Siti Nurhaliza', 'siti.it@sikwan.com', 'EMP003', 'Staff', 'IT (Administrator)', false);

-- 3. Marketing Division
INSERT INTO profiles (id, name, email, employee_id, role, division, is_marketing)
VALUES 
('PASTE_UUID_HERE', 'Ahmad Rizki', 'ahmad.mkt@sikwan.com', 'EMP004', 'Manager', 'Marketing', true),
('PASTE_UUID_HERE', 'Dewi Lestari', 'dewi.mkt@sikwan.com', 'EMP005', 'Staff', 'Marketing', true);

-- 4. Digital Marketing Division
INSERT INTO profiles (id, name, email, employee_id, role, division, is_marketing)
VALUES 
('PASTE_UUID_HERE', 'Eko Prasetyo', 'eko.digimkt@sikwan.com', 'EMP006', 'Manager', 'Digital Marketing', false),
('PASTE_UUID_HERE', 'Rina Wijaya', 'rina.digimkt@sikwan.com', 'EMP007', 'Staff', 'Digital Marketing', false);

-- 5. PDP Division
INSERT INTO profiles (id, name, email, employee_id, role, division, is_marketing)
VALUES 
('PASTE_UUID_HERE', 'Hendra Gunawan', 'hendra.pdp@sikwan.com', 'EMP008', 'Manager', 'PDP (Produksi, Distribusi dan Percetakan)', false),
('PASTE_UUID_HERE', 'Linda Sari', 'linda.pdp@sikwan.com', 'EMP009', 'Staff', 'PDP (Produksi, Distribusi dan Percetakan)', false);

-- 6. Operasional Division
INSERT INTO profiles (id, name, email, employee_id, role, division, is_marketing)
VALUES 
('PASTE_UUID_HERE', 'Agus Setiawan', 'agus.ops@sikwan.com', 'EMP010', 'Manager', 'Operasional', false),
('PASTE_UUID_HERE', 'Maya Kusuma', 'maya.ops@sikwan.com', 'EMP011', 'Staff', 'Operasional', false);

-- 7. Logistik Division
INSERT INTO profiles (id, name, email, employee_id, role, division, is_marketing)
VALUES 
('PASTE_UUID_HERE', 'Rudi Hartono', 'rudi.log@sikwan.com', 'EMP012', 'Manager', 'Logistik dan Perdagangan Umum', false),
('PASTE_UUID_HERE', 'Ani Rahayu', 'ani.log@sikwan.com', 'EMP013', 'Staff', 'Logistik dan Perdagangan Umum', false);

-- 8. Keuangan Division
INSERT INTO profiles (id, name, email, employee_id, role, division, is_marketing)
VALUES 
('PASTE_UUID_HERE', 'Bambang Sutrisno', 'bambang.fin@sikwan.com', 'EMP014', 'Manager', 'Keuangan', false),
('PASTE_UUID_HERE', 'Fitri Handayani', 'fitri.fin@sikwan.com', 'EMP015', 'Staff', 'Keuangan', false);
*/

-- ============================================
-- QUICK SETUP GUIDE
-- ============================================
-- Untuk mempercepat setup, gunakan cara ini:
-- 1. Buka Supabase Dashboard
-- 2. Pergi ke Authentication > Users
-- 3. Klik "Add User" dan buat user dengan:
--    - Email: admin@sikwan.com
--    - Password: karyawan123
--    - Confirm Password: karyawan123
-- 4. Setelah user dibuat, copy UUID-nya
-- 5. Jalankan query ini (ganti UUID):
--    INSERT INTO profiles (id, name, email, employee_id, role, division)
--    VALUES ('PASTE_UUID_HERE', 'Admin Utama', 'admin@sikwan.com', 'EMP001', 'Administrator', 'IT (Administrator)');
-- 6. Sekarang Anda bisa login dengan admin@sikwan.com / karyawan123