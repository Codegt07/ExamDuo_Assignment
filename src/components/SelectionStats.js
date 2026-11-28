
import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";

const years = ["2026", "2025", "2024", "2023", "2022", "2021"];

const SelectionStats = () => {
  const [exam, setExam] = useState("JEE Main");
  const [year, setYear] = useState("2026");

  return (
    <View className="mt-5">

      <Text className="text-[21px] font-extrabold text-[#292929] mb-3">
        Our selections
      </Text>

      <View className="border border-[#E7E7E7] rounded-[18px] p-3">

        <View className="flex-row bg-[#F2F2F2] rounded-xl p-1">

          {["JEE Main", "JEE Advanced"].map(item => {
            const active = exam === item;

            return (
              <TouchableOpacity
                key={item}
                onPress={() => setExam(item)}
                className={`flex-1 py-3 rounded-lg items-center ${
                  active ? "bg-[#DDF3FC]" : ""
                }`}
              >
                <Text
                  className={`text-[14px] font-extrabold ${
                    active ? "text-[#087FB5]" : "text-[#777777]"
                  }`}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            );
          })}

        </View>

        <Text className="text-[54px] font-extrabold text-[#292929] text-center mt-3">
          2004
        </Text>

        <Text className="text-[16px] font-extrabold text-[#292929] text-center">
          selections in 2026
        </Text>

        <Text className="text-[13px] text-[#888888] text-center mt-1">
          All ranks under AIR 25,000
        </Text>

        <View
          className="flex-row justify-between mt-4"
          style={{ columnGap: 6 }}
        >
          {years.map(item => {
            const active = year === item;

            return (
              <TouchableOpacity
                key={item}
                onPress={() => setYear(item)}
                className={`flex-1 py-2 rounded-xl border items-center ${
                  active
                    ? "bg-[#DDF3FC] border-[#079CE0]"
                    : "bg-white border-[#E5E5E5]"
                }`}
              >
                <Text
                  className={`font-bold text-[12px] ${
                    active ? "text-[#087FB5]" : "text-[#777777]"
                  }`}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

      </View>
    </View>
  );
};

export default SelectionStats;
