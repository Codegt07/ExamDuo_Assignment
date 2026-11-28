
import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';

const categories = [
  'All',
  'JEE Main',
  'JEE Advanced',
  'NEET',
];

const CategoryFilters = ({ selected, onSelect }) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      className="mt-3"
    >
      <View className="flex-row items-center gap-2">

        {categories.map(category => {
          const active = selected === category;

          return (
            <TouchableOpacity
              key={category}
              onPress={() => onSelect(category)}
              className={`px-5 py-2.5 rounded-xl border ${
                active
                  ? 'bg-[#DFF4FF] border-[#079CE0]'
                  : 'bg-white border-[#E5E5E5]'
              }`}
            >
              <Text
                className={`text-[13px] font-semibold ${
                  active ? 'text-[#087FB5]' : 'text-[#555555]'
                }`}
              >
                {category}
              </Text>
            </TouchableOpacity>
          );
        })}

      </View>
    </ScrollView>
  );
};

export default CategoryFilters;
