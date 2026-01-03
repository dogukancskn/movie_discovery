import { useRouter } from 'expo-router'
import React from 'react'
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'

const MovieCard = ({ movie }) => {
    const router = useRouter()
    return (
        <TouchableOpacity onPress={()=>router.push(`/(movie)/${movie.id}`)} style={styles.card}>
            <Image
                style={styles.poster}
                source={{
                    uri: movie.poster_path
                        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                        : 'https://via.placeholder.com/300x450'
                }}
            />

            <View style={styles.info}>
                <Text style={styles.title} numberOfLines={2}>
                    {movie.title}
                </Text>

                <Text style={styles.rating}>
                    ⭐ {movie.vote_average?.toFixed(1)}
                </Text>
            </View>
        </TouchableOpacity>
    )
}

export default MovieCard

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        marginHorizontal: 12,
        marginVertical: 8,
        backgroundColor: '#1e1e1e',
        borderRadius: 10,
        overflow: 'hidden',
    },
    poster: {
        width: 90,
        height: 135,
    },
    info: {
        flex: 1,
        padding: 10,
        justifyContent: 'center',
    },
    title: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    rating: {
        marginTop: 6,
        color: '#f5c518',
        fontSize: 14,
    },
})