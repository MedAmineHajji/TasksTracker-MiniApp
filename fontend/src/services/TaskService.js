import axios from 'axios';

const BASE_URL = 'http://localhost:3000/tasks';

export const getTasks = async () => {
  const response = await axios.get(BASE_URL);
  return response.data; // return array directly
};

export const addTask = (task) => axios.post(BASE_URL, task);

export const updateStatus = (id, status) =>
  axios.patch(`${BASE_URL}/${id}/status`, { status });
