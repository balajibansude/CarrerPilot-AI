import axios from 'axios';

const API_BASE = '/api';

// Auth APIs
export const authAPI = {
  register: (data) => axios.post(`${API_BASE}/auth/register`, data),
  login: (data) => axios.post(`${API_BASE}/auth/login`, data),
  getMe: () => axios.get(`${API_BASE}/auth/me`),
};

// Assessment APIs
export const assessmentAPI = {
  submit: (data) => axios.post(`${API_BASE}/assessment`, data),
  getHistory: () => axios.get(`${API_BASE}/assessment/history`),
};

// Recommendation APIs
export const recommendationAPI = {
  get: () => axios.get(`${API_BASE}/recommendations`),
};

// Roadmap APIs
export const roadmapAPI = {
  getAll: () => axios.get(`${API_BASE}/roadmap`),
  getByCareer: (career) => axios.get(`${API_BASE}/roadmap/${encodeURIComponent(career)}`),
};

// Chatbot APIs
export const chatbotAPI = {
  sendMessage: (message, conversationHistory) =>
    axios.post(`${API_BASE}/chatbot/message`, { message, conversationHistory }),
};

// Career Test APIs
export const testAPI = {
  getCategories: () => axios.get(`${API_BASE}/test/categories`),
  getTest: (category) => axios.get(`${API_BASE}/test/${encodeURIComponent(category)}`),
  submitTest: (category, answers) => axios.post(`${API_BASE}/test/submit`, { category, answers }),
  getHistory: () => axios.get(`${API_BASE}/test/history`),
};

// Study Materials APIs
export const materialAPI = {
  getCategories: () => axios.get(`${API_BASE}/materials/categories`),
  getMaterials: (career, params = {}) => {
    const query = new URLSearchParams(params).toString();
    return axios.get(`${API_BASE}/materials/${encodeURIComponent(career)}${query ? '?' + query : ''}`);
  },
};
