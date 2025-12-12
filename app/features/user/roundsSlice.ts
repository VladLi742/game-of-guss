import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { userApi } from "~/api/loginSlice";
import Cookies from 'js-cookie';
import type { RootState } from "../../store";
import { type Round, roundsApi } from "~/api/roundsSlice";


export interface userState {
    rounds: Round[],
}

const initialState: userState = {
    rounds: [],
}

export const roundsSlice = createSlice({
    name: 'rounds',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        // Автоматически сохраняем токен при успешном логине
        builder.addMatcher(
            roundsApi.endpoints.getRounds.matchFulfilled,
            (state, action) => {
                state.rounds = action.payload.data;
            }
        )
    }
})

export const selectRounds = (id: string) => (state: RootState) => state.rounds.rounds.find(round => round.id === id);


// Action creators are generated for each case reducer function
export const {  } = roundsSlice.actions

export default roundsSlice.reducer
