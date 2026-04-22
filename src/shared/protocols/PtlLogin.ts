export interface ReqLogin {
    username: string,
    password: string
}

export interface ResLogin {
    user: {
        id: number,
        nickname: string
    }
}