import axios from "axios";

const API_URL = "http://localhost:5000/api/wishes";

export const getWishes = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const createWish = async (wish) => {
  const response = await axios.post(API_URL, wish);
  return response.data;
};

export const getWishById = async (wishId) => {
  const response = await axios.get(
    `${API_URL}/${wishId}`
  );

  return response.data;
};