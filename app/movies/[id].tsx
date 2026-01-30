import { View, Text, ScrollView, Image, ActivityIndicator, TouchableOpacity } from 'react-native';
import React from 'react';
import { useLocalSearchParams, router } from 'expo-router';
import useFetch from '@/services/useFetch';
import { fetchMovieDetails } from '@/services/api';
import { icons } from '@/constants/icons';
import { useTheme } from '@/contexts/ThemeContext';

interface MovieInfoProps {
  label: string;
  value?: string | number | null;
}

const MovieInfo = ({ label, value }: MovieInfoProps) => {
  const { theme } = useTheme();
  const textColor = theme === 'dark' ? '#F2F2F2' : '#151312';
  const secondaryTextColor = theme === 'dark' ? '#A8B5DB' : '#9CA4AB';

  return (
    <View className="flex-col items-start justify-center mt-5">
      <Text style={{ color: secondaryTextColor, fontSize: 12 }}>{label}</Text>
      <Text style={{ color: textColor, fontWeight: 'bold', fontSize: 14, marginTop: 4 }}>
        {value || 'N/A'}
      </Text>
    </View>
  );
};

const MovieDetails = () => {
  const { id } = useLocalSearchParams();
  const { theme } = useTheme();
  const bgColor = theme === 'dark' ? '#0f0D23' : '#F2F2F2';
  const textColor = theme === 'dark' ? '#F2F2F2' : '#151312';
  const secondaryTextColor = theme === 'dark' ? '#A8B5DB' : '#9CA4AB';
  const placeholderColor = theme === 'dark' ? '#221f3D' : '#F2F2F2';
  const accentColor = '#ccbafc';

  const { data: movie, loading, error } = useFetch(() => fetchMovieDetails(id as string));

  if (loading) {
    return (
      <View style={{ flex: 1, backgroundColor: bgColor, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={textColor} />
      </View>
    );
  }

  if (error || !movie) {
    return (
      <View style={{ flex: 1, backgroundColor: bgColor, justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ color: textColor }}>Failed to load</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: bgColor }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 80 }}>
        {/* Poster */}
        {movie.poster_path ? (
          <Image
            source={{ uri: `https://image.tmdb.org/t/p/w500${movie.poster_path}` }}
            style={{ width: '100%', height: 550 }}
            resizeMode="stretch"
          />
        ) : (
          <View style={{ width: '100%', height: 550, backgroundColor: placeholderColor, justifyContent: 'center', alignItems: 'center' }}>
            <Text style={{ color: secondaryTextColor }}>No Image</Text>
          </View>
        )}

        <View style={{ paddingHorizontal: 20, marginTop: 20 }}>
          <Text style={{ color: textColor, fontSize: 26, fontWeight: 'bold' }}>{movie.title}</Text>

          <View style={{ flexDirection: 'row', marginTop: 8, gap: 8 }}>
            <Text style={{ color: secondaryTextColor, fontSize: 14 }}>
              {movie.release_date ? movie.release_date.split('-')[0] : 'N/A'}
            </Text>
            <Text style={{ color: secondaryTextColor, fontSize: 14 }}>
              {movie.runtime ? `${movie.runtime} min` : 'N/A'}
            </Text>
          </View>

          <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 8, backgroundColor: placeholderColor, padding: 4, borderRadius: 6, gap: 4 }}>
            <Image source={icons.star} style={{ width: 16, height: 16 }} />
            <Text style={{ color: textColor, fontWeight: 'bold', fontSize: 14 }}>
              {Math.round(movie.vote_average ?? 0)}/10
            </Text>
            <Text style={{ color: secondaryTextColor, fontSize: 12 }}>
              ({movie.vote_count ?? 0} votes)
            </Text>
          </View>

          <MovieInfo label="Overview" value={movie.overview} />
          <MovieInfo label="Genres" value={movie.genres?.map((g: any) => g.name).join(' - ') || 'N/A'} />

          <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '50%' }}>
            <MovieInfo
              label="Budget"
              value={movie.budget ? `$${(movie.budget / 1_000_000).toFixed(1)} millions` : 'N/A'}
            />
            <MovieInfo
              label="Revenue"
              value={movie.revenue ? `$${Math.round(movie.revenue / 1_000_000)} millions` : 'N/A'}
            />
          </View>

          <MovieInfo
            label="Production Companies"
            value={movie.production_companies?.map((c: any) => c.name).join(' - ') || 'N/A'}
          />
        </View>
      </ScrollView>

      <TouchableOpacity
        style={{
          position: 'absolute',
          bottom: 20,
          left: 20,
          right: 20,
          backgroundColor: accentColor,
          paddingVertical: 14,
          borderRadius: 12,
          flexDirection: 'row',
          justifyContent: 'center',
          alignItems: 'center',
        }}
        onPress={() => router.back()}
      >
        <Image source={icons.arrow} style={{ width: 20, height: 20, transform: [{ rotate: '180deg' }], marginRight: 8 }} tintColor="#fff" />
        <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Go Back</Text>
      </TouchableOpacity>
    </View>
  );
};

export default MovieDetails;
