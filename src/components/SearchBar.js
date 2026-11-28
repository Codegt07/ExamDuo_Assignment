
import React from 'react';
import { View, TextInput } from 'react-native';
import { Search } from 'lucide-react-native';

const SearchBar = ({ value, onChangeText }) => {
  return (
    <View className="h-[50px] flex-row items-center bg-[#F5F5F5] border border-[#EEEEEE] rounded-xl px-4">

      <Search size={20} color="#858585" strokeWidth={1.8} />

      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder="Search courses, test series"
        placeholderTextColor="#929292"
        className="flex-1 ml-3 text-[14px] text-[#292929]"
      />

    </View>
  );
};

export default SearchBar;
