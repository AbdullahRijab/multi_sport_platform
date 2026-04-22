import axios from "axios";

// API key (replace with your actual key)
const API_KEY = "YOUR_API_KEY";

// Axios instance configuration
const api = axios.create({
    baseURL: "https://v3.football.api-sports.io",
    headers: {
        "x-apisports-key": API_KEY
    }
});

// Fetch live football matches
export const getLiveMatches = async () => {

    // API request
    const response = await api.get("/fixtures?live=all");

    // Return only relevant data
    return response.data.response;
};