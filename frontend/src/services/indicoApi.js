import axios from "axios";

const API_BASE = process.env.REACT_APP_BACKEND_URL;

export const fetchEvents = async () => {
  const res = await axios.get(`${API_BASE}/api/events`);
  return res.data;
};
