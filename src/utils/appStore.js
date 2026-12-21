import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../features/userSlice"
import feedReducer from "../features/feedSlice"

const appStore = configureStore({
    reducer : {
        user : userReducer,
        feed : feedReducer,
    }
})

export default appStore