import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL || "/api";

export const fetchNews = async (category = "") => {
  const response = await axios.get(`${BASE_URL}/news`, {
    params: { category },
  });
  return response.data;
};

export const searchNews = async (query) => {
  const response = await axios.get(`${BASE_URL}/news/search`, {
    params: { q: query },
  });
  return response.data;
};