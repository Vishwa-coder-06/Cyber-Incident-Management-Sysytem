import api from "../api/axios";

export const loginUser = async (email, password) => {
  const response = await api.post("/api/auth/login", {
    email,
    password,
  });
  return response.data;
};

export const googleLoginUser = async (idToken) => {
  const response = await api.post("/api/auth/google", {
    idToken,
  });
  return response.data;
};

export const registerUser = async (payload) => {
  const response = await api.post("/api/auth/register", payload);
  return response.data;
};
