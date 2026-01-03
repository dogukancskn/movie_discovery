import { createSlice } from '@reduxjs/toolkit';

const favoritesSlice = createSlice({
    name: "favorites",
    initialState: {
        list: []
    },
    reducers: {
        addFavorite: (state, action) => {
            const exists = state.list.find(
                item => item.id === action.payload.id
            );
            if (!exists) {
                state.list.push(action.payload)
            }
        },
        removeFavorite: (state, action) => {
            state.list.filter(
                item => item.id !== action.payload
            );
        }
    }
});

export const { addFavorite, removeFavorite } = favoritesSlice.actions
export default favoritesSlice.reducer