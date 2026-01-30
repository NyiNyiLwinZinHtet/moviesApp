import { Tabs } from 'expo-router';
import React from 'react';
import { images } from '@/constants/images';
import { icons } from '@/constants/icons';
import { Image, ImageBackground, Text, View } from 'react-native';
import { useTheme } from '@/contexts/ThemeContext'; // import global theme

// TabIcon component
const TabIcon = ({ focused, icon, title }: any) => {
  const { theme } = useTheme(); // get current theme
  const textColor = theme === 'dark' ? '#FFFFFF' : '#151312';
  const iconTint = theme === 'dark' ? '#FFFFFF' : '#A8B5DB';

  if (focused) {
    return (
      <ImageBackground
        source={images.highlight}
        className="flex flex-row w-full flex-1 min-w-[100px] min-h-16 mt-6 items-center justify-center rounded-full overflow-hidden"
      >
        <Image source={icon} tintColor={textColor} className="size-5" />
        <Text style={{ color: textColor }} className="text-base font-semibold ml-1">
          {title}
        </Text>
      </ImageBackground>
    );
  }

  return (
    <View className="size-full justify-center items-center mt-6 rounded-full">
      <Image source={icon} tintColor={iconTint} className="size-5" />
    </View>
  );
};

// ✅ Uppercase component name fixes hook error
const TabsLayout = () => {
  const { theme } = useTheme();

  return (
    <Tabs
      screenOptions={{
        tabBarShowLabel: false,
        tabBarItemStyle: {
          width: '100%',
          height: '100%',
          justifyContent: 'center',
          alignItems: 'center',
        },
        tabBarStyle: {
          backgroundColor: theme === 'dark' ? '#0f0D23' : '#F2F2F2',
          borderRadius: 50,
          marginHorizontal: 20,
          marginBottom: 36,
          height: 52,
          position: 'absolute',
          overflow: 'hidden',
          borderWidth: 1,
          borderColor: theme === 'dark' ? '#0f0D23' : '#E0E0E0',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          headerShown: false,
          tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon={icons.home} title="Home" />,
        }}
      />

      <Tabs.Screen
        name="search"
        options={{
          title: 'Search',
          headerShown: false,
          tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon={icons.search} title="Search" />,
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          headerShown: false,
          tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon={icons.person} title="Profile" />,
        }}
      />

      <Tabs.Screen
        name="saved"
        options={{
          title: 'Saved',
          headerShown: false,
          tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon={icons.save} title="Saved" />,
        }}
      />

      <Tabs.Screen
        name="setting"
        options={{
          title: 'Settings',
          headerShown: false,
          tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon={icons.setting} title="Settings" />,
        }}
      />
    </Tabs>
  );
};

export default TabsLayout;
