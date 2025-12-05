import { api } from "../lib/axiosClient";

async function chatWithBot(text, sessionId) {
    try {
        const res = await api.post("/chat", { text, sessionId });

        return res.data;
    } catch (e) {
        console.error(e);
    }
}

async function createSessionApi() {
    try {
        const res = await api.post("/chat/session");
        return res.data;
    } catch (e) {
        console.error(e);
    }
}

export {
    chatWithBot,
    createSessionApi
}