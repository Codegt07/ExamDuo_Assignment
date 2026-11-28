
import React from "react";
import { View, Text, Image } from "react-native";

const StudentCard = ({ name, rank, exam = "JEE Advanced 2026" }) => {
  return (
    <View className="flex-row items-center bg-[#F9FCFE] border border-[#E6E6E6] rounded-[17px] p-3 mr-3 min-w-[245px]">

      <Image
        source={
          name === "Udyan Goyal"
            ? require("../assets/images/udyan-avatar.png")
            : require("../assets/images/dhruvi-avatar.png")
        }
        className="w-12 h-12 rounded-full"
        resizeMode="cover"
      />

      <View className="flex-1 ml-2">
        <Text className="text-[13px] font-extrabold text-[#292929]">
          {name}
        </Text>

        <Text className="text-[11px] text-[#858585] mt-1">
          {exam}
        </Text>
      </View>

      {rank && (
        <View className="bg-[#DDF3FC] px-2 py-2 rounded-lg ml-1">
          <Text className="text-[#087FB5] font-extrabold text-[12px]">
            {rank}
          </Text>
        </View>
      )}

    </View>
  );
};

export default StudentCard;
