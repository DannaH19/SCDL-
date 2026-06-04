import axios from "axios";

const API_URL =
  "http://localhost:3000/api/sedes";

const getHeaders = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem(
      "token"
    )}`,
  },
});

export const getSedes =
  async () => {
    const response =
      await axios.get(
        API_URL,
        getHeaders()
      );

    return response.data;
  };

export const createSede =
  async (data) => {
    const response =
      await axios.post(
        API_URL,
        data,
        getHeaders()
      );

    return response.data;
  };

export const updateSede =
  async (id, data) => {
    const response =
      await axios.put(
        `${API_URL}/${id}`,
        data,
        getHeaders()
      );

    return response.data;
  };

export const deleteSede =
  async (id) => {
    const response =
      await axios.delete(
        `${API_URL}/${id}`,
        getHeaders()
      );

    return response.data;
  };