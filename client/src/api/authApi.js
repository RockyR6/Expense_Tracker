import api from "./axiosInstance";

const getErrorMessage = (error, fallback) =>
  error.response?.data?.message || error.message || fallback;

export const getProfileApi = async () => {
  try {
    const { data } = await api.get("/auth/me")
    return data;
  } catch (error) {
    throw new Error(getErrorMessage(error, "Not authorized"))
  }
}

export const registerUserApi = async (userData) => {
  try {
    const { data } = await api.post("/auth/register", userData);
    return data;
  } catch (error) {
    throw new Error(getErrorMessage(error, "Registration failed"));
  }
};

export const loginUserApi = async (Credential) => {
  try {
    const { data } = await api.post("/auth/login", Credential);
    return data;
  } catch (error) {
    throw new Error(getErrorMessage(error, "Login failed"));
  }
};

export const logoutUserApi = async () => {
  try {
    const { data } = await api.post("/auth/logout");
    return data;
  } catch (error) {
    throw new Error(getErrorMessage(error, "Logout failed"));
  }
};
