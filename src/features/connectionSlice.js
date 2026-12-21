import { addUser, removeUser } from "./userSlice.js";
import { createSlice } from "@reduxjs/toolkit";

const connectionSlice = createSlice({
    name : "connection",
    initialState : null,
    reducers : {
        addConnection : (state, action) => action.payload ,
        removeConnection : () => null
    },
    extraReducers: builder => {
        builder.addCase(removeUser, () => null)
            .addCase(addUser, (state, action) => action.meta?.profileUpdate ? state : null);
    }
})

export const {addConnection, removeConnection} = connectionSlice.actions

export default connectionSlice.reducer