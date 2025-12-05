import { api } from "../lib/axiosClient";

async function loginApi(credentials) {
    return await api.post('/login', {
        email: credentials.email,
        password: credentials.password
    }).then((res) => {
        return res.data
    })
}

async function signupApi(credentials) {
    return await api.post('/signup', {
        fullname: credentials.fullname,
        email: credentials.email,
        password: credentials.password,
        confirmPassword: credentials.confirmPassword
    }).then((res) => {
        return res.data
    })
}

async function getProfileApi() {
    const res = await api.get('/profile');
    return res.data
}

export {
    loginApi,
    signupApi,
    getProfileApi
}