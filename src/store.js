import { configureStore } from '@reduxjs/toolkit'
import favoritesReducer from './features/favorites/favoritesSlice'
import moviesReducer from './features/movies/moviesSlice'

export const store = configureStore({
    reducer:{
        movies: moviesReducer,
        favorites:favoritesReducer,
    }
}) 