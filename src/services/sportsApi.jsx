import axios from "axios";

const API_KEY = "YOUR_API_KEY";

const api = axios.create({
    baseURL: "https://v3.football.api-sports.io",
    headers: {
        "x-apisports-key": API_KEY
    }
});

export const getLiveMatches = async () => {
    const response = await api.get("/fixtures?live=all");
    return response.data.response;
};