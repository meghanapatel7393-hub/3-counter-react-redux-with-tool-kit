import { createSlice } from "@reduxjs/toolkit";

const privacySlice = createSlice({
  name: "privacy",
  initialState: { privacy: false },
  reducers: {
    togglePrivacy: (state) => {
      state.privacy = !state.privacy;
    },
  },
});

export const privacyAction = privacySlice.actions;
export default privacySlice;
