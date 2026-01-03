import { useLocalSearchParams } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { addFavorite, removeFavorite } from "../../src/features/favorites/favoritesSlice";

const MovieDetails = () => {
  const dispatch = useDispatch()
  const { id } = useLocalSearchParams()

  const movie = useSelector(state =>
    state.movies.list?.find(m => m.id == id));

  const favorites = useSelector(state => state.favorites.list);
  const isFavorite = favorites.some(f => f.id === movie.id);

  if (!movie) return <Text>Film/Dizi Bulunamadı</Text>



  return (
    <ScrollView style={styles.container}>
      <Image style={styles.image} source={{ uri: `https://image.tmdb.org/t/p/w500${movie.poster_path}` }}></Image>

      <Text style={styles.title}>
        {movie.title}
      </Text>

      <Text style={styles.overview}>
        {movie.overview?.trim()
          ? movie.overview
          : "Bu film için henüz bir açıklama eklenmemiş."}
      </Text>

      <Pressable
        style={[
          styles.favButton,
          { backgroundColor: isFavorite ? "#999" : "#e50914" },
        ]}
        onPress={() => dispatch(
          isFavorite ? removeFavorite(movie.id) : addFavorite(movie)
        )}
      >

        <Text style={styles.favText}>
          {isFavorite ? "Favoriden Çıkar" : "Favori Ekle"}
        </Text>
      </Pressable>

    </ScrollView>
  )
}

export default MovieDetails

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  image: {
    width: "100%",
    height: 420,
    borderRadius: 12,
    marginBottom: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 8,
  },
  overview: {
    fontSize: 16,
    lineHeight: 22,
  },
  favButton: {
    padding: 14,
    borderRadius: 10,
    marginVertical: 16,
    alignItems: "center",
  },
  favText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },

});
