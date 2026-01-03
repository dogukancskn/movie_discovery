import { createSlice } from '@reduxjs/toolkit'


const moviesSlice = createSlice({
    name: 'movies',
    initialState: {
        list: [],
        loading: false,
        error: null
    },
    reducers: {
        setLoading: (state, action) => {
            state.loading = action.payload
        },
        setMovies: (state, action) => {
            state.list = action.payload
        },
        setError: (state, action) => {
            state.error = action.payload
        },
    },
})

export const { setLoading, setMovies, setError } = moviesSlice.actions
export default moviesSlice.reducer