import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'


export const userApi = createApi({
    reducerPath: 'userApi',
    baseQuery: fetchBaseQuery({ baseUrl: '/' }), // 'http://v2991160.hosted-by-vdsina.ru/api/v1/auth/'
    endpoints: (build) => ({
        login: build.query<{ token: string, username: string, role: string }, { username: string, password: string }>({
            query: (data) => ({
                url: 'login',
                method: 'POST',
                body: data
            }),
        }),
    }),
})


export const { useLoginQuery, useLazyLoginQuery } = userApi
