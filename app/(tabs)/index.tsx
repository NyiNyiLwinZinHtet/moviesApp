import { Image, View, Text, ActivityIndicator, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { images } from "@/constants/images";
import { icons } from "@/constants/icons";
import SearchBar from "@/components/SearchBar";
import { useRouter } from "expo-router";
import { fetchMovies } from "@/services/api";
import useFetch from "@/services/useFetch";
import MovieCard from "@/components/MovieCard";
import { getTrendingMovies } from "@/services/appwrite";
import TrendingCard from "@/components/TrendingCard";
import { useTheme } from "@/contexts/ThemeContext";

export default function Index() {
  const router = useRouter();
  const { theme } = useTheme();

  const { data: trendingMovies, loading: trendingLoading, error: trendingError } = useFetch(getTrendingMovies);
  const { data: movies, loading: moviesLoading, error: moviesError } = useFetch(() => fetchMovies({ query: "" }));

  const bgColor = theme === "dark" ? "#0f0D23" : "#F2F2F2";
  const textColor = theme === "dark" ? "#F2F2F2" : "#151312";
  const errorColor = "#FF3B30";

  return (
    <View style={{ flex: 1, backgroundColor: bgColor }}>
      <Image source={images.bg} style={{ position: "absolute", width: "100%", height: "100%" }} resizeMode="cover" />

      <SafeAreaView style={{ flex: 1 }}>
        <FlatList
          data={movies}
          numColumns={3}
          renderItem={({ item }) => <MovieCard {...item} theme={theme} />}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          columnWrapperStyle={{ justifyContent: "flex-start", gap: 12, marginBottom: 10 }}
          contentContainerStyle={{ paddingBottom: 32, paddingHorizontal: 10 }}
          ListHeaderComponent={
            <>
              {/* Logo */}
              <View style={{ alignItems: "center", marginTop: 16 }}>
                <Image source={icons.logo} style={{ width: 48, height: 40 }} />
              </View>

              {/* Search Bar */}
              <View style={{ paddingHorizontal: 10, marginVertical: 12 }}>
                <SearchBar
                  onPress={() => router.push("/search")}
                  placeholder="Search movies here..."
                  theme={theme}
                />
              </View>

              {/* Trending Movies */}
              {trendingMovies && trendingMovies.length > 0 && (
                <View style={{ marginTop: 16 }}>
                  <Text style={{ color: textColor, fontSize: 18, fontWeight: "bold", marginBottom: 12, paddingHorizontal: 10 }}>
                    Trending Movies
                  </Text>
                  <FlatList
                    horizontal
                    data={trendingMovies}
                    showsHorizontalScrollIndicator={false}
                    ItemSeparatorComponent={() => <View style={{ width: 8 }} />}
                    renderItem={({ item, index }) => <TrendingCard movie={item} index={index} theme={theme} />}
                    keyExtractor={(item) => item.movie_id.toString()}
                    style={{ paddingHorizontal: 10 }}
                  />
                </View>
              )}

              {/* Latest Movies Header */}
              <Text style={{ color: textColor, fontSize: 18, fontWeight: "bold", marginVertical: 12, paddingHorizontal: 10 }}>
                Latest Movies
              </Text>

              {(moviesLoading || trendingLoading) && <ActivityIndicator size="large" color={textColor} style={{ marginTop: 20 }} />}
              {(moviesError || trendingError) && (
                <Text style={{ color: errorColor, textAlign: "center", marginTop: 20 }}>
                  Error : {moviesError?.message || trendingError?.message}
                </Text>
              )}
            </>
          }
          ListEmptyComponent={
            !moviesLoading && !moviesError && !trendingLoading && !trendingError && (
              <Text style={{ color: textColor, textAlign: "center", marginTop: 20 }}>
                No movies found.
              </Text>
            )
          }
        />
      </SafeAreaView>
    </View>
  );
}
