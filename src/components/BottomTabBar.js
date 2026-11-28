
import React from "react";
import { View, Text, TouchableOpacity } from "react-native";

import {
  House,
  BookOpen,
  Trophy,
  Users,
  UserRound,
} from "lucide-react-native";

const tabs = [
  { name: "Home", Icon: House },
  { name: "My Courses", Icon: BookOpen },
  { name: "Scoreboard", Icon: Trophy },
  { name: "Community", Icon: Users },
  { name: "Profile", Icon: UserRound },
];

const BottomTabBar = ({ activeTab = "Home", onTabChange }) => {
  return (
    <View className="flex-row items-center bg-white border-t border-[#EEEEEE] px-2 py-2">

      {tabs.map(({ name, Icon }) => {
        const active = activeTab === name;

        return (
          <TouchableOpacity
            key={name}
            onPress={() => onTabChange?.(name)}
            className="flex-1 items-center justify-center"
          >
            <View
              className={`w-full max-w-[76px] items-center justify-center py-2 rounded-xl ${
                active ? "bg-[#DDF3FC]" : "bg-white"
              }`}
            >
              <Icon
                size={23}
                color={active ? "#087FB5" : "#858585"}
                strokeWidth={active ? 2.2 : 1.7}
              />

              <Text
                numberOfLines={1}
                className={`text-[10px] mt-1 ${
                  active
                    ? "text-[#087FB5] font-bold"
                    : "text-[#777777] font-medium"
                }`}
              >
                {name}
              </Text>
            </View>
          </TouchableOpacity>
        );
      })}

    </View>
  );
};

export default BottomTabBar;
