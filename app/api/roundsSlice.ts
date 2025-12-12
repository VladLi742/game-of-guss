import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import Cookies from 'js-cookie';

export type Round = {
    id: string,
    startTime: string,
    endTime: string,
    totalScore: number,
    createdAt: string
}

type Rounds = {
    data: Round[],
    pagination: {
        limit: number,
        nextCursor: null,
        hasMore: boolean
    }
}

type TopStat = {
    taps: number,
    score: number,
    user: {
        username: string
    },
}

type RoundDetails = {
    round: Round,
    topStats: TopStat[],
    myStats: {
        taps: number,
        score: number
    }
}

const baseQuery = fetchBaseQuery({
    baseUrl: '/',
    // baseUrl: 'http://v2991160.hosted-by-vdsina.ru/api/v1/',
    prepareHeaders: (headers, { getState }) => {
        const token = Cookies.get('token');
        console.log(token)
        if (token) {
            headers.set('authorization', `Bearer ${token}`)
        }

        return headers
    },
    credentials: 'include',
})

export const roundsApi = createApi({
    reducerPath: 'roundsApi',
    baseQuery,
    tagTypes: ['Rounds'],
    endpoints: (build) => ({
        getRounds: build.query<Rounds, void>({
            query: () => ({
                url: `rounds?cursor=&limit=10`,
            }),
            providesTags: ['Rounds'],
        }),
        createRound: build.mutation<Round, void>({
            query: () => ({
                url: 'rounds',
                method: 'POST',
            }),
            async onQueryStarted(arg, { dispatch, queryFulfilled }) {
                try {
                    await queryFulfilled;

                    setTimeout(() => {
                        dispatch(roundsApi.util.invalidateTags(['Rounds']));
                    }, 1000);

                } catch (error) {

                }
            },
        }),
        getRoundDetails: build.query<RoundDetails, string>({
            query: id => ({
                url: `rounds/${id}`,
            })
        })
    }),
})


export const { useGetRoundsQuery, useCreateRoundMutation, useGetRoundDetailsQuery } = roundsApi
