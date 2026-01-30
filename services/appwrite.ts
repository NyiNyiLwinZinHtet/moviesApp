import { Client, Databases, Query, ID } from "appwrite";

const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID!;
const COLLECTION_ID = process.env.EXPO_PUBLIC_APPWRITE_TABLE_ID!;

const client = new Client()
  .setEndpoint(process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT!)
  .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!);

const database = new Databases(client);

export const updateSearchCount = async (query: string, movie: Movie | null) => {
  if (!movie) return;

  try {
    // 1. Check if this searchTerm already exists
    const result = await database.listDocuments(
      DATABASE_ID,
      COLLECTION_ID,
      [Query.equal("searchTerm", query)]
    );

    if (result.documents.length > 0) {
      // 2. Update count
      const existing = result.documents[0];

      await database.updateDocument(
        DATABASE_ID,
        COLLECTION_ID,
        existing.$id,
        {
          count: (existing.count || 0) + 1
        }
      );
    } else {
      // 3. Create new record
      await database.createDocument(
        DATABASE_ID,
        COLLECTION_ID,
        ID.unique(),
        {
          searchTerm: query,
          count: 1,
          movie_id: movie.id, // must be integer (your schema)
          title: movie.title,
          poster_url: `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        }
      );
    }
  } catch (error) {
    console.error("Error updating search count:", error);
  }
};

export const getTrendingMovies = async (): Promise<TrendingMovie[] | undefined > => { // Define return type
    try {
         const result = await database.listDocuments( // Fetch top 5 trending movies
      DATABASE_ID,
      COLLECTION_ID,
      [
        Query.limit(5), 
        Query.orderDesc("count"),
    ]);
    return result.documents as unknown as TrendingMovie[]; // return documents casted to TrendingMovie[]

    }catch (error) {
      console.log("Error fetching trending movies:", error);
        return undefined;
    }

}
