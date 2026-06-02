import axios from "axios";

const API = axios.create({
  baseURL:
    "https://employee-management-api-xygd.onrender.com/api/employees",
});

export const getEmployees = () => API.get("/");

export const createEmployee = (employee) =>
  API.post("/", employee);

export const updateEmployee = (id, employee) =>
  API.put(`/${id}`, employee);

export const deleteEmployee = (id) =>
  API.delete(`/${id}`);

export default API;