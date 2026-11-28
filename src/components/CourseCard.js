
import React from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import { CalendarDays } from "lucide-react-native";

const CourseCard = ({ course, onEnroll }) => {
  return (
    <View className="flex-row items-center bg-white border border-[#E8E8E8] rounded-[18px] p-3 mb-3">

      <Image
        source={require("../assets/images/champ-course.png")}
        className="w-[90px] h-[90px] rounded-2xl"
        resizeMode="cover"
      />

      {/* Course Details */}
      <View className="flex-1 ml-3">
        <Text
          numberOfLines={1}
          className="text-[13px] font-extrabold text-[#292929]"
        >
          {course.title}
        </Text>

        <View className="flex-row items-center mt-2">
          <CalendarDays size={15} color="#858585" />
          <Text className="text-[11px] text-[#858585] ml-1">
            28 Oct – 31 Dec 26
          </Text>
        </View>

        {/* Price, Discount and Enroll */}
        <View className="flex-row items-center mt-2 gap-1.5">
          <Text className="text-[15px] font-extrabold text-[#292929]">
            ₹2,999
          </Text>

          <Text className="text-[11px] text-[#999999] line-through">
            ₹4,284
          </Text>

          <View className="bg-[#FFF1D9] px-2 py-1 rounded-md">
            <Text className="text-[10px] font-bold text-[#D98A00]">
              30% OFF
            </Text>
          </View>

          <TouchableOpacity
            onPress={() => onEnroll?.(course)}
            className="bg-[#079CE0] px-3 py-2 rounded-xl ml-1"
          >
            <Text className="text-white font-bold text-[12px]">
              Enroll
            </Text>
          </TouchableOpacity>
        </View>
      </View>

    </View>
  );
};

export default CourseCard;
