import { http, HttpResponse } from 'msw'

export const handlers = [
    http.post('/login', () => {
        return HttpResponse.json({
            role: 'ADMIN',
            username: 'admin',
            token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIwMTlhZTI3NC03MjI1LTcxY2ItYjhmZC1kMDQ2ZjY0NzU2OTQiLCJpYXQiOjE3NjU0NTQ4NjF9.Y7G9P1uSSK0qN8ICrFQQC7tIu5BGF1u41Cqbi-1XclE',
        })
    }),
    http.get('/rounds?cursor=&limit=10', () => {
        return HttpResponse.json({
            data: [
                {
                    id: "round_1",
                    startTime: "2025-12-11T09:00:00.000Z",
                    endTime: "2025-12-15T10:30:00.000Z",
                    totalScore: 85,
                    createdAt: "2024-03-15T08:45:00.000Z"
                },
                {
                    id: "round_2",
                    startTime: "2025-12-15T14:20:00.000Z",
                    endTime: "2025-12-18T15:45:00.000Z",
                    totalScore: 92,
                    createdAt: "2024-03-14T14:10:00.000Z"
                },
                {
                    id: "round_3",
                    startTime: "2024-03-13T11:15:00.000Z",
                    endTime: "2024-03-13T12:30:00.000Z",
                    totalScore: 78,
                    createdAt: "2024-03-13T11:00:00.000Z"
                },
                {
                    id: "round_4",
                    startTime: "2024-03-12T16:45:00.000Z",
                    endTime: "2024-03-12T18:15:00.000Z",
                    totalScore: 88,
                    createdAt: "2024-03-12T16:30:00.000Z"
                },
                {
                    id: "round_5",
                    startTime: "2024-03-11T10:30:00.000Z",
                    endTime: "2024-03-11T11:45:00.000Z",
                    totalScore: 95,
                    createdAt: "2024-03-11T10:15:00.000Z"
                },
                {
                    id: "round_6",
                    startTime: "2024-03-10T13:20:00.000Z",
                    endTime: "2024-03-10T14:50:00.000Z",
                    totalScore: 81,
                    createdAt: "2024-03-10T13:05:00.000Z"
                },
                {
                    id: "round_7",
                    startTime: "2024-03-09T08:45:00.000Z",
                    endTime: "2024-03-09T10:00:00.000Z",
                    totalScore: 73,
                    createdAt: "2024-03-09T08:30:00.000Z"
                },
                {
                    id: "round_8",
                    startTime: "2024-03-08T15:30:00.000Z",
                    endTime: "2024-03-08T17:00:00.000Z",
                    totalScore: 89,
                    createdAt: "2024-03-08T15:15:00.000Z"
                },
                {
                    id: "round_9",
                    startTime: "2024-03-07T12:10:00.000Z",
                    endTime: "2024-03-07T13:40:00.000Z",
                    totalScore: 76,
                    createdAt: "2024-03-07T11:55:00.000Z"
                },
                {
                    id: "round_10",
                    startTime: "2024-03-06T09:55:00.000Z",
                    endTime: "2024-03-06T11:20:00.000Z",
                    totalScore: 91,
                    createdAt: "2024-03-06T09:40:00.000Z"
                },
                {
                    id: "round_11",
                    startTime: "2024-03-05T14:15:00.000Z",
                    endTime: "2024-03-05T15:35:00.000Z",
                    totalScore: 84,
                    createdAt: "2024-03-05T14:00:00.000Z"
                },
                {
                    id: "round_12",
                    startTime: "2024-03-04T10:40:00.000Z",
                    endTime: "2024-03-04T12:00:00.000Z",
                    totalScore: 79,
                    createdAt: "2024-03-04T10:25:00.000Z"
                },
                {
                    id: "round_13",
                    startTime: "2024-03-03T16:20:00.000Z",
                    endTime: "2024-03-03T17:45:00.000Z",
                    totalScore: 87,
                    createdAt: "2024-03-03T16:05:00.000Z"
                },
                {
                    id: "round_14",
                    startTime: "2024-03-02T11:30:00.000Z",
                    endTime: "2024-03-02T13:00:00.000Z",
                    totalScore: 93,
                    createdAt: "2024-03-02T11:15:00.000Z"
                },
                {
                    id: "round_15",
                    startTime: "2024-03-01T08:50:00.000Z",
                    endTime: "2024-03-01T10:15:00.000Z",
                    totalScore: 82,
                    createdAt: "2024-03-01T08:35:00.000Z"
                }
            ],
            pagination: {
                limit: 10,
                nextCursor: "round_10",
                hasMore: true
            }
        })
    }),
    http.post('/rounds', () => {
        return HttpResponse.json({
            id: "round_15",
            startTime: "2024-03-01T08:50:00.000Z",
            endTime: "2024-03-01T10:15:00.000Z",
            totalScore: 82,
            createdAt: "2024-03-01T08:35:00.000Z"
        })
    }),
    http.get('/rounds/round_1', () => {
        return HttpResponse.json({
            round: {
                id: "round_1",
                startTime: "2025-12-11T20:00:00.000Z",
                endTime: "2025-12-11T21:00:00.000Z",
                totalScore: 85,
                createdAt: "2024-03-15T08:45:00.000Z"
            },
            topStats: [
                {
                    taps: 0,
                    score: 0,
                    user: {
                        "username": "string"
                    }
                }
            ],
            myStats: {
                taps: 0,
                score: 0
            }
    })
    }),
]
