import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "counter",
  initialState: { counterVal: 0, privacyNew: false },
  reducers: {
    increment: (state) => {
      state.counterVal++;
    },
    decrement: (state) => {
      state.counterVal--;
    },
    add: (state, action) => {
      state.counterVal += action.payload;
    },
    sub: (state, action) => {
      state.counterVal -= action.payload;
    },
    togglePrivacy: (state) => {
      state.privacyNew = !state.privacyNew;
    },
    reset: (state) => {
      state.counterVal = 0;
    },
  },
});

export const counterAction = counterSlice.actions;
export default counterSlice;
