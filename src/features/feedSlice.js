import { createSlice } from "@reduxjs/toolkit";
import { addUser, removeUser } from "./userSlice.js";

const feedSlice = createSlice({
    name : "feed",
    initialState : null,
    reducers : {
        addFeed : (state, action) => {
            return action.payload
        },
        removeUserFromFeed: (state, action) => {
            return state?.filter(
                (user) => user._id !== action.payload
            ) ?? null;
        }
    },
    extraReducers: (builder) => {
        builder.addCase(removeUser, () => null)
               .addCase(addUser, (state, action) => action.meta?.profileUpdate ? state : null);
    }
})
export const {addFeed, removeUserFromFeed} = feedSlice.actions

export default feedSlice.reducer
