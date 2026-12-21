
import { createSlice } from "@reduxjs/toolkit";

const requestSlice = createSlice({

    name: "request",

    initialState: null,

    reducers: {

        addRequest: (state, action) => {
            return action.payload;
        },

        removeRequest: (state, action) => {
            return state?.filter(
                (request) => request._id !== action.payload
            ) ?? null;
        },

        clearRequests: () => {
            return null;
        }

    }

})

export const {
    addRequest,
    removeRequest,
    clearRequests
} = requestSlice.actions;

export default requestSlice.reducer;
