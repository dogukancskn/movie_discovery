import { setError, setLoading, setMovies } from "@/src/features/movies/moviesSlice";
import { useEffect } from "react";
import { ActivityIndicator, FlatList, Text } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import MovieCard from '../components/MovieCard';
import { fetchTrendingMovies } from '../src/features/movies/moviesService';


export default function Index() {
  const { list, loading, error } = useSelector(state => state.movies)
  const dispatch = useDispatch()

  useEffect(() => {
    const loadMovies = async () => {
      try {
        dispatch(setLoading(true))
        const movies = await fetchTrendingMovies()
        dispatch(setMovies(movies))
      } catch (error) {
        dispatch(setError(error.message))
      } finally {
        dispatch(setLoading(false))
      }
    }

    loadMovies()
  }, [])

  if (loading) return <ActivityIndicator />
  if (error) return <Text>Hata: {error}</Text>

  return (
    <FlatList
      data={list}
      keyExtractor={item => item.id}
      renderItem={({ item }) => (
        <MovieCard movie={item}></MovieCard>
      )}
    ></FlatList>
  );
}
