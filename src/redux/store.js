import { configureStore, createSlice } from '@reduxjs/toolkit';

const countSlice = createSlice({
    name: "count",
    initialState: {
        value: 0
    },
    reducers: {
        increment: (state) => { state.value += 1 },
        decrement: (state) => { state.value -= 1 },
    }
});

const store = configureStore({
    reducer: {
        count: countSlice.reducer
    }
});

export const { increment, decrement } = countSlice.actions;

export default store;