import {createSlice} from '@reduxjs/toolkit';
const counterSlice = createSlice({
    name: 'counter',
    initialState: {
        value:0,
        isRunning: false,
    },
    reducers: {
        increment: (state) => {if (state.isRunning) state.value += 1;},
        decrement: (state) => {if (state.isRunning) state.value -= 1;},
        reset: (state) => {state.value = 0;},
        start: (state) => {state.isRunning = true;},
        stop: (state) => {state.isRunning = false;},

    },
});
export const {increment, decrement, reset,start,stop} =  counterSlice.actions;
export default counterSlice.reducer;