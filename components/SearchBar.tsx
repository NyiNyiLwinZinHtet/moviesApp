import { Image, View, TextInput, TouchableOpacity } from 'react-native';
import React from 'react';
import { icons } from '@/constants/icons';

interface SearchBarProps {
  onPress?: () => void;           // optional for handling tap
  placeholder: string;
  value?: string;
  onChangeText?: (text: string) => void;
  theme?: 'light' | 'dark';       // optional theme prop
}

const SearchBar = ({ onPress, placeholder, value, onChangeText, theme = 'dark' }: SearchBarProps) => {
  const bgColor = theme === 'dark' ? '#0f0D23' : '#F2F2F2';
  const textColor = theme === 'dark' ? '#F2F2F2' : '#151312';
  const iconTint = theme === 'dark' ? '#ccbafcff' : '#151312';

  return (
    <TouchableOpacity
      activeOpacity={1} // so the TouchableOpacity doesn't fade on tap
      onPress={onPress}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: bgColor,
        borderRadius: 50,
        paddingHorizontal: 16,
        paddingVertical: 8,
      }}
    >
      <Image source={icons.search} style={{ width: 20, height: 20, tintColor: iconTint }} resizeMode="contain" />
      <TextInput
        style={{
          flex: 1,
          marginLeft: 8,
          color: textColor,
          fontSize: 14,
        }}
        placeholder={placeholder}
        placeholderTextColor={iconTint}
        value={value}
        onChangeText={onChangeText}
        onFocus={onPress} // optional: call onPress when focused
      />
    </TouchableOpacity>
  );
};

export default SearchBar;
