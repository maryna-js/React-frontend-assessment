import axios from 'axios';
import { API_BASE_URL, API_ENDPOINTS } from '../constants/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const recordsApi = {
  getAll: async (params = {}) => {
    const response = await api.get(API_ENDPOINTS.RECORDS, { params });
    return response.data.data || [];
  },

  getById: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.RECORDS}/${id}`);
    return response.data;
  },

  getDepartments: async () => {
    const response = await api.get(API_ENDPOINTS.DEPARTMENTS);
    return response.data;
  },

  getStatuses: async () => {
    const response = await api.get(API_ENDPOINTS.STATUSES);
    return response.data;
  },

  create: async (recordData) => {
    const response = await api.post(API_ENDPOINTS.RECORDS, recordData);
    return response.data;
  },
};

export default recordsApi;

