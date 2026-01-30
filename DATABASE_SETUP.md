# Setup Database SIKWAN - Panduan Lengkap

## Langkah 1: Jalankan Schema SQL

1. Buka Supabase Dashboard
2. Pergi ke **SQL Editor**
3. Copy semua isi dari `schema.sql`
4. Paste dan klik **Run**

## Langkah 2: Disable Email Confirmation (Opsional untuk Testing)

1. Buka **Authentication** > **Providers** > **Email**
2. Scroll ke bawah
3. **Uncheck** "Confirm email"
4. Klik **Save**

## Langkah 3: Buat User Administrator

### Cara Manual (Recommended):

1. Buka **Authentication** > **Users**
2. Klik **Add User**
3. Isi:
   - **Email**: `admin@sikwan.com`
   - **Password**: `karyawan123`
   - **Confirm Password**: `karyawan123`
   - **Auto Confirm User**: ✅ (centang)
4. Klik **Create User**
5. **Copy UUID** yang muncul (contoh: `a1b2c3d4-e5f6-7890-abcd-ef1234567890`)

### Cara Alternatif (Via Web App):

Jika Anda sudah disable email confirmation, Anda bisa register langsung via web app di halaman Admin > Register Employee.

## Langkah 4: Insert Profile Administrator

1. Masih di Supabase Dashboard, buka **SQL Editor**
2. Jalankan query ini (ganti `PASTE_UUID_HERE` dengan UUID dari langkah 3):

```sql
INSERT INTO profiles (id, name, email, employee_id, role, division, is_marketing)
VALUES
  ('PASTE_UUID_HERE', 'Admin Utama', 'admin@sikwan.com', 'EMP001', 'Administrator', 'IT (Administrator)', false);
```

## Langkah 5: Test Login

1. Buka aplikasi web (http://localhost:5173)
2. Login dengan:
   - **Email**: `admin@sikwan.com`
   - **Password**: `karyawan123`
3. Jika berhasil, Anda akan masuk sebagai Administrator!

---

## Langkah 6: Tambah Karyawan Lain (Opsional)

Setelah login sebagai Admin, Anda bisa:

### Cara 1: Via Web App (Recommended)

1. Masuk ke halaman **Admin** (sidebar)
2. Klik **Register New Employee**
3. Isi form dan submit
4. User baru akan otomatis dibuat!

### Cara 2: Manual via Supabase Dashboard

Untuk setiap karyawan:

1. **Authentication** > **Users** > **Add User**
   - Email: sesuai list di bawah
   - Password: `karyawan123`
   - Auto Confirm: ✅

2. Copy UUID, lalu jalankan INSERT di SQL Editor

---

## Daftar Karyawan Sample (Per Divisi)

### 1. IT Division

```sql
-- Manager IT
INSERT INTO profiles (id, name, email, employee_id, role, division, is_marketing)
VALUES ('PASTE_UUID_HERE', 'Budi Santoso', 'budi.it@sikwan.com', 'EMP002', 'Manager', 'IT (Administrator)', false);

-- Staff IT
INSERT INTO profiles (id, name, email, employee_id, role, division, is_marketing)
VALUES ('PASTE_UUID_HERE', 'Siti Nurhaliza', 'siti.it@sikwan.com', 'EMP003', 'Staff', 'IT (Administrator)', false);
```

### 2. Marketing Division

```sql
-- Manager Marketing
INSERT INTO profiles (id, name, email, employee_id, role, division, is_marketing)
VALUES ('PASTE_UUID_HERE', 'Ahmad Rizki', 'ahmad.mkt@sikwan.com', 'EMP004', 'Manager', 'Marketing', true);

-- Staff Marketing
INSERT INTO profiles (id, name, email, employee_id, role, division, is_marketing)
VALUES ('PASTE_UUID_HERE', 'Dewi Lestari', 'dewi.mkt@sikwan.com', 'EMP005', 'Staff', 'Marketing', true);
```

### 3. Digital Marketing Division

```sql
-- Manager Digital Marketing
INSERT INTO profiles (id, name, email, employee_id, role, division, is_marketing)
VALUES ('PASTE_UUID_HERE', 'Eko Prasetyo', 'eko.digimkt@sikwan.com', 'EMP006', 'Manager', 'Digital Marketing', false);

-- Staff Digital Marketing
INSERT INTO profiles (id, name, email, employee_id, role, division, is_marketing)
VALUES ('PASTE_UUID_HERE', 'Rina Wijaya', 'rina.digimkt@sikwan.com', 'EMP007', 'Staff', 'Digital Marketing', false);
```

### 4. PDP Division

```sql
-- Manager PDP
INSERT INTO profiles (id, name, email, employee_id, role, division, is_marketing)
VALUES ('PASTE_UUID_HERE', 'Hendra Gunawan', 'hendra.pdp@sikwan.com', 'EMP008', 'Manager', 'PDP (Produksi, Distribusi dan Percetakan)', false);

-- Staff PDP
INSERT INTO profiles (id, name, email, employee_id, role, division, is_marketing)
VALUES ('PASTE_UUID_HERE', 'Linda Sari', 'linda.pdp@sikwan.com', 'EMP009', 'Staff', 'PDP (Produksi, Distribusi dan Percetakan)', false);
```

### 5. Operasional Division

```sql
-- Manager Operasional
INSERT INTO profiles (id, name, email, employee_id, role, division, is_marketing)
VALUES ('PASTE_UUID_HERE', 'Agus Setiawan', 'agus.ops@sikwan.com', 'EMP010', 'Manager', 'Operasional', false);

-- Staff Operasional
INSERT INTO profiles (id, name, email, employee_id, role, division, is_marketing)
VALUES ('PASTE_UUID_HERE', 'Maya Kusuma', 'maya.ops@sikwan.com', 'EMP011', 'Staff', 'Operasional', false);
```

### 6. Logistik Division

```sql
-- Manager Logistik
INSERT INTO profiles (id, name, email, employee_id, role, division, is_marketing)
VALUES ('PASTE_UUID_HERE', 'Rudi Hartono', 'rudi.log@sikwan.com', 'EMP012', 'Manager', 'Logistik dan Perdagangan Umum', false);

-- Staff Logistik
INSERT INTO profiles (id, name, email, employee_id, role, division, is_marketing)
VALUES ('PASTE_UUID_HERE', 'Ani Rahayu', 'ani.log@sikwan.com', 'EMP013', 'Staff', 'Logistik dan Perdagangan Umum', false);
```

### 7. Keuangan Division

```sql
-- Manager Keuangan
INSERT INTO profiles (id, name, email, employee_id, role, division, is_marketing)
VALUES ('PASTE_UUID_HERE', 'Bambang Sutrisno', 'bambang.fin@sikwan.com', 'EMP014', 'Manager', 'Keuangan', false);

-- Staff Keuangan
INSERT INTO profiles (id, name, email, employee_id, role, division, is_marketing)
VALUES ('PASTE_UUID_HERE', 'Fitri Handayani', 'fitri.fin@sikwan.com', 'EMP015', 'Staff', 'Keuangan', false);
```

---

## Troubleshooting

### Error: "User already exists"

- User dengan email tersebut sudah ada di auth.users
- Cek di Authentication > Users
- Gunakan email lain atau hapus user yang ada

### Error: "duplicate key value violates unique constraint"

- Employee ID atau Email sudah digunakan
- Ganti dengan yang unik

### Tidak bisa login setelah create user

- Pastikan sudah insert ke tabel `profiles`
- Cek apakah UUID di profiles sama dengan di auth.users
- Pastikan email confirmation sudah di-disable

### Login berhasil tapi data tidak muncul

- Cek apakah RLS (Row Level Security) sudah di-setup dengan benar
- Untuk testing, Anda bisa disable RLS sementara:
  ```sql
  ALTER TABLE profiles DISABLE ROW LEVEL SECURITY;
  ALTER TABLE attendance DISABLE ROW LEVEL SECURITY;
  -- dst untuk tabel lainnya
  ```

---

## Password Default

Semua user menggunakan password: **`karyawan123`**

Untuk keamanan production, pastikan user mengganti password setelah login pertama kali!

---

## Next Steps

Setelah setup database:

1. ✅ Test login sebagai Admin
2. ✅ Test registrasi karyawan baru via web app
3. ✅ Test login sebagai Staff
4. ✅ Test fitur absensi, timesheet, dll
5. ✅ Test approval system sebagai Manager
6. ✅ Build mobile app dan test di Android
