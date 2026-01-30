
import React from 'react';
import { View, Text } from 'react-native';

interface MetricCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  color: string;
}

const MetricCard: React.FC<MetricCardProps> = ({ title, value, icon, color }) => {
  return (
    <View className={`p-5 rounded-3xl ${color} shadow-lg flex flex-col justify-between h-36`}>
      <View className="flex flex-row justify-between items-start">
        <Text className="text-[10px] font-bold text-white/80 uppercase tracking-widest">{title}</Text>
        <View className="bg-white/20 p-2 rounded-xl">
          {icon}
        </View>
      </View>
      <Text className="text-2xl font-bold text-white">{value}</Text>
    </View>
  );
};

export default MetricCard;
