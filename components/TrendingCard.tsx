import { Text, View, TouchableOpacity, Image } from 'react-native';
import React from 'react';
import { Link } from 'expo-router';
import MaskedView from '@react-native-masked-view/masked-view';
import { images } from '@/constants/images';
import { icons } from '@/constants/icons';
import { useTheme } from '@/contexts/ThemeContext';

interface TrendingCardProps {
  movie: {
    movie_id: number;
    title: string;
    poster_url: string;
    vote_average?: number; // optional rating
  };
  index: number;
}

const TrendingCard = ({ movie: { movie_id, title, poster_url, vote_average }, index }: TrendingCardProps) => {
  const { theme } = useTheme();

  const textColor = theme === 'dark' ? '#F2F2F2' : '#151312';
  const secondaryTextColor = theme === 'dark' ? '#A8B5DB' : '#9CA4AB';
  const bgPlaceholder = theme === 'dark' ? '#221f3D' : '#F2F2F2';

  return (
    <Link href={`/movies/${movie_id}`} asChild>
      <TouchableOpacity className="w-32 relative pl-5">
        {/* Poster */}
        <Image
          source={{ uri: poster_url }}
          className="w-32 h-48 rounded-lg"
          resizeMode="cover"
          style={{ backgroundColor: bgPlaceholder }}
        />

        {/* Ranking number with masked gradient */}
        <View className="absolute bottom-9 -left-3.5 px-2 py-1 rounded-full">
          <MaskedView
            maskElement={
              <Text style={{ color: textColor, fontSize: 48, fontWeight: 'bold' }}>
                {index + 1}
              </Text>
            }
          >
            <Image source={images.rankingGradient} className="size-14" resizeMode="cover" />
          </MaskedView>
        </View>

        {/* Movie title */}
        <Text
          style={{ color: textColor }}
          className="text-sm font-bold mt-2"
          numberOfLines={2}
        >
          {title}
        </Text>

        {/* Star rating */}
        {vote_average !== undefined && (
          <View className="flex-row items-center justify-start gap-x-1 mt-1">
            <Image source={icons.star} className="size-4" />
            <Text style={{ color: textColor }} className="text-xs font-bold uppercase">
              {Math.round(vote_average / 2)}
            </Text>
          </View>
        )}
      </TouchableOpacity>
    </Link>
  );
};

export default TrendingCard;
