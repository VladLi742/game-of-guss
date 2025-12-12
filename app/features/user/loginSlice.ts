import { createSlice } from '@reduxjs/toolkit'
import Cookies from 'js-cookie';

import { userApi } from "~/api/loginSlice";
import type { RootState } from "../../store";


export interface userState {
    role: string,
    username: string
}

const initialState: userState = {
    role: '',
    username: '',
}

export const counterSlice = createSlice({
    name: 'login',
    initialState,
    reducers: { },
    extraReducers: (builder) => {
        builder.addMatcher(
            userApi.endpoints.login.matchFulfilled,
            (state, action) => {
                Cookies.set('token', action.payload.token)
                state.username = action.payload.username
                state.role = action.payload.role
            }
        )
    }
})

export const selectIsAdminRole = (state: RootState) => state.user.role === 'ADMIN';
export const selectUsername = (state: RootState) => state.user.username || 'Имя игрока';


export default counterSlice.reducer
