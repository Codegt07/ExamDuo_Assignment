
import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';

const HeroBanner = ({ onEnroll }) => {
  return (
    <View className="mt-5">

      <View className="bg-[#078BCB] rounded-2xl h-[220px] p-5 overflow-hidden relative">

        <View className="z-10 w-[78%]">

          <Text
            numberOfLines={1}
            className="text-white text-[12px] font-bold tracking-wider mt-2"
          >
            TEST SERIES · Target JEE Main 2027
          </Text>

          <Text
            numberOfLines={1}
            adjustsFontSizeToFit
            className="text-white text-[19px] font-extrabold mt-4"
          >
            UTS-I Ultimate Test Series
          </Text>

          <Text className="text-white text-[20px] font-extrabold mt-4">
            Starting at ₹999
          </Text>

          <Text className="text-white text-[14px] mt-1">
            Starts Nov 1st 2026
          </Text>

          <TouchableOpacity
            onPress={onEnroll}
            className="bg-white rounded-xl px-4 py-2 self-start mt-8"
          >
            <Text className="text-[#078BCB] font-black text-[15px]">
              Enroll
            </Text>
          </TouchableOpacity>

        </View>

        <Image
          source={require("../assets/images/examduo-banner-student.png")}
          className="absolute right-0 bottom-[-12px] w-[150px] h-[165px]"
          resizeMode="contain"
        />

      </View>

      <View className="flex-row justify-center items-center mt-3 gap-1.5">
        <View className="w-5 h-1.5 rounded-full bg-[#078BCB]" />
        <View className="w-1.5 h-1.5 rounded-full bg-[#D8D8D8]" />
        <View className="w-1.5 h-1.5 rounded-full bg-[#D8D8D8]" />
      </View>

    </View>
  );
};

export default HeroBanner;
