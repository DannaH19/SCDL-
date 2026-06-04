import axios from "axios";

const API_URL =
  "http://localhost:3000/api/remisiones";

const getHeaders = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem(
      "token"
    )}`,
  },
});

export const getRemisiones =
  async () => {
    const response =
      await axios.get(
        API_URL,
        getHeaders()
      );

    return response.data;
  };

export const createRemision =
  async (data) => {
    const response =
      await axios.post(
        API_URL,
        data,
        getHeaders()
      );

    return response.data;
  };

export const updateRemision =
  async (id, data) => {
    const response =
      await axios.put(
        `${API_URL}/${id}`,
        data,
        getHeaders()
      );

    return response.data;
  };