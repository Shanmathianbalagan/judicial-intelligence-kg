import axios from "axios";

const apiClient = axios.create({
  baseURL: "http://127.0.0.1:8000",
  timeout: 10000
});

export const searchCases = async (query) => {
  const response = await apiClient.get("/cases/search", {
    params: { q: query }
  });
  return response.data;
};

export const getCaseGraph = async (caseId) => {
  const response = await apiClient.get(`/cases/${caseId}/graph`);
  return response.data;
};

export default apiClient;
