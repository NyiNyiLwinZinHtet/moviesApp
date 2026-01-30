import { Text, TouchableOpacity, Image, View } from 'react-native';
import React from 'react';
import { Link } from 'expo-router';
import { icons } from '@/constants/icons';
import { useTheme } from '@/contexts/ThemeContext';

interface Movie {
  id: number;
  title: string;
  poster_path?: string;
  vote_average: number;
  release_date?: string;
}

const MovieCard = ({ id, title, poster_path, vote_average, release_date }: Movie) => {
  const { theme } = useTheme();

  // dynamic colors
  const textColor = theme === 'dark' ? '#F2F2F2' : '#151312';
  const secondaryTextColor = theme === 'dark' ? '#A8B5DB' : '#9CA4AB';
  const bgPlaceholder = theme === 'dark' ? '#221f3D' : '#F2F2F2';

  return (
    <Link href={`/movies/${id}`} asChild>
      <TouchableOpacity className="w-[30%]">
        <Image
          source={{
            uri: poster_path
              ? `https://image.tmdb.org/t/p/w500${poster_path}`
              : 'https://via.placeholder.com/600x400/1a1a1a/ffffff.png',
          }}
          className="w-full h-52 rounded-lg"
          resizeMode="cover"
          style={{ backgroundColor: bgPlaceholder }}
        />
        <Text
          style={{ color: textColor }}
          className="text-sm font-bold mt-2"
          numberOfLines={1}
        >
          {title}
        </Text>

        <View className="flex-row items-center justify-start gap-x-1 mt-1">
          <Image source={icons.star} className="size-4" />
          <Text style={{ color: textColor }} className="text-xs font-bold uppercase">
            {Math.round(vote_average / 2)}
          </Text>
        </View>

        <View className="mt-1">
          <Text style={{ color: secondaryTextColor }} className="text-xs">
            {release_date?.split('-')[0]}
          </Text>
        </View>
      </TouchableOpacity>
    </Link>
  );
};

export default MovieCard;
