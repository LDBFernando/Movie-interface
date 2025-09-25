const API_KEY = "547ea54904df369c4bb2eba9293ff833";
const BASE_URL = "https://api.themoviedb.org/3";

export const getPopularMovies = async () => {
    //throw new Error("Simulated API error");
    //await new Promise(resolve => setTimeout(resolve, 3000));
    const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
    const data = await response.json();
    return data.results;
};

export const searchMovies = async (query) => {
    const response = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`);
    const data = await response.json();
    return data.results;
};