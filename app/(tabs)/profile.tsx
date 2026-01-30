import { View, Text, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import { useTheme } from '@/contexts/ThemeContext';
import { icons } from '@/constants/icons';

const Profile = () => {
  const { theme } = useTheme();

  const bgColor = theme === 'dark' ? '#0f0D23' : '#F2F2F2';
  const textColor = theme === 'dark' ? '#F2F2F2' : '#151312';
  const accentColor = '#ccbafcff';

  const isLoggedIn = false; // replace with your auth logic

  return (
    <View style={{ flex: 1, backgroundColor: bgColor, alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      {/* User Avatar */}
      <Image
        source={isLoggedIn ? { uri: 'https://via.placeholder.com/100' } : icons.person}
        style={{ width: 100, height: 100, borderRadius: 50, marginBottom: 16 }}
      />

      {/* Greeting or prompt */}
      <Text style={{ color: textColor, fontSize: 18, fontWeight: 'bold', marginBottom: 8 }}>
        {isLoggedIn ? 'Welcome Back!' : 'Hello Guest'}
      </Text>

      {!isLoggedIn && (
        <TouchableOpacity
          style={{
            backgroundColor: accentColor,
            paddingHorizontal: 20,
            paddingVertical: 10,
            borderRadius: 25,
            marginTop: 12,
          }}
          onPress={() => {
            // navigation to register/login screen
          }}
        >
          <Text style={{ color: textColor, fontWeight: 'bold' }}>Register / Login</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default Profile;
