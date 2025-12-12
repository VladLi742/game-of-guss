import { configureStore } from '@reduxjs/toolkit'

import userReducer from './features/user/loginSlice'
import roundsReducer from './features/user/roundsSlice'
import { userApi } from "~/api/loginSlice";
import { roundsApi } from "~/api/roundsSlice";

export const store = configureStore({
    reducer: {
        user: userReducer,
        rounds: roundsReducer,
        [userApi.reducerPath]: userApi.reducer,
        [roundsApi.reducerPath]: roundsApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat([userApi.middleware, roundsApi.middleware]),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
