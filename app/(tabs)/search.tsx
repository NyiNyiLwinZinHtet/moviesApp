import { View, Image, FlatList, ActivityIndicator, Text } from 'react-native';
import { images } from '@/constants/images';
import MovieCard from '@/components/MovieCard';
import useFetch from '@/services/useFetch';
import { fetchMovies } from '@/services/api';
import { icons } from '@/constants/icons';
import SearchBar from '@/components/SearchBar';
import { useState, useEffect } from 'react';
import { updateSearchCount } from '@/services/appwrite';
import { useTheme } from "@/contexts/ThemeContext";

const Search = () => {
  const { theme } = useTheme(); // ✅ fixed
  const [searchQuery, setSearchQuery] = useState('');

  const { data: movies, loading, error, refetch: loadMovies, reset } = useFetch(
    () => fetchMovies({ query: searchQuery }),
    false
  );

  useEffect(() => {
    const timeoutId = setTimeout(async () => {
      if (searchQuery.trim()) {
        await loadMovies();
      } else {
        reset();
      }
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  useEffect(() => {
    if (movies?.length > 0 && movies?.[0]) {
      updateSearchCount(searchQuery, movies[0]);
    }
  }, [movies]);

  // dynamic theme colors
  const bgColor = theme === 'dark' ? '#0f0D23' : '#F2F2F2';
  const textColor = theme === 'dark' ? '#F2F2F2' : '#151312';
  const secondaryTextColor = theme === 'dark' ? '#A8B5DB' : '#151312';
  const accentColor = '#ccbafcff';

  return (
    <View style={{ flex: 1, backgroundColor: bgColor }}>
      <Image
        source={images.bg}
        style={{ position: 'absolute', width: '100%', height: '100%' }}
        resizeMode="cover"
      />

      <FlatList
        data={movies}
        numColumns={3}
        renderItem={({ item }) => <MovieCard {...item} theme={theme} />}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingBottom: 100, paddingHorizontal: 10 }}
        columnWrapperStyle={{ justifyContent: 'flex-start', gap: 12, marginBottom: 10 }}
        ListHeaderComponent={
          <>
            {/* Logo */}
            <View style={{ alignItems: 'center', marginTop: 16 }}>
              <Image source={icons.logo} style={{ width: 48, height: 40 }} />
            </View>

            {/* SearchBar */}
            <View style={{ marginVertical: 12 }}>
              <SearchBar
                placeholder="Search movies here..."
                value={searchQuery}
                onChangeText={setSearchQuery}
                theme={theme} // pass theme for dark/light mode
              />
            </View>

            {/* Loading/Error */}
            {loading && <ActivityIndicator size="large" color={accentColor} style={{ marginVertical: 12 }} />}
            {error && <Text style={{ color: '#FF3B30', textAlign: 'center', marginVertical: 12 }}>{error.message}</Text>}

            {/* Search Result Title */}
            {!loading && !error && searchQuery.trim() && movies?.length > 0 && (
              <Text style={{ color: textColor, textAlign: 'center', fontWeight: 'bold', fontSize: 16, marginVertical: 12 }}>
                Search Results for <Text style={{ color: accentColor }}>&quot;{searchQuery}&quot;</Text>
              </Text>
            )}
          </>
        }
        ListEmptyComponent={
          !loading && !error ? (
            <View style={{ marginTop: 20 }}>
              <Text style={{ color: secondaryTextColor, textAlign: 'center', fontSize: 14 }}>
                {searchQuery.trim() ? 'No Movie found. Please try a different search.' : 'Search for a movie above'}
              </Text>
            </View>
          ) : null
        }
      />
    </View>
  );
};

export default Search;
