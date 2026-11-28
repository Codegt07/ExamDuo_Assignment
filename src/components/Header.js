
import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';
import { ChevronDown } from 'lucide-react-native';

const CartIcon = () => (
  <Svg width={21} height={21} viewBox="0 0 24 24" fill="none">
    <Path
      d="M2.5 3.5H4.5L7.2 15.2C7.4 16 8.1 16.5 8.9 16.5H18.1C18.9 16.5 19.6 16 19.8 15.2L21.5 7H6"
      stroke="#292929"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M8 19.5H8.1M18 19.5H18.1"
      stroke="#292929"
      strokeWidth={3}
      strokeLinecap="round"
    />
    <Circle cx={8.1} cy={19.5} r={1.1} fill="#292929" />
    <Circle cx={18.1} cy={19.5} r={1.1} fill="#292929" />
  </Svg>
);

const BellIcon = () => (
  <Svg width={21} height={21} viewBox="0 0 24 24" fill="none">
    <Path
      d="M5 17H19L17.5 15.2V10.5C17.5 7.3 15.5 5 12 5C8.5 5 6.5 7.3 6.5 10.5V15.2L5 17Z"
      stroke="#292929"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M10 19C10.4 20 11.1 20.5 12 20.5C12.9 20.5 13.6 20 14 19"
      stroke="#292929"
      strokeWidth={1.6}
      strokeLinecap="round"
    />
  </Svg>
);

const Header = () => {
  return (
    <View className="flex-row items-center py-3">
      <Image
        source={require("../assets/images/examduo-avatar.png")}
        className="w-12 h-12 rounded-full"
        resizeMode="cover"
      />

      <View className="flex-1 ml-3">
        <Text className="text-[18px] font-extrabold text-[#292929]">
          Hi, Harsh
        </Text>

        <View className="flex-row items-center mt-1">
          <Text className="text-[12px] font-extrabold text-[#168BBB]">
            JEE Main · Target 2027
          </Text>
          <ChevronDown size={14} color="#168BBB" />
        </View>
      </View>

      <TouchableOpacity className="p-2">
        <CartIcon />
      </TouchableOpacity>

      <TouchableOpacity className="p-2">
        <BellIcon />
      </TouchableOpacity>
    </View>
  );
};

export default Header;
