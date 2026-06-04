import axios from "axios";

const API_URL =
  "http://localhost:3000/api/citas";

const getHeaders = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem(
      "token"
    )}`,
  },
});

export const getCitas =
  async () => {
    const response =
      await axios.get(
        API_URL,
        getHeaders()
      );

    return response.data;
  };

export const createCita =
  async (data) => {
    const response =
      await axios.post(
        API_URL,
        data,
        getHeaders()
      );

    return response.data;
  };

export const updateCita =
  async (id, data) => {
    const response =
      await axios.put(
        `${API_URL}/${id}`,
        data,
        getHeaders()
      );

    return response.data;
  };

export const cancelarCita =
  async (id) => {
    const response =
      await axios.patch(
        `${API_URL}/${id}/cancelar`,
        {},
        getHeaders()
      );

    return response.data;
  };