import API from "./api";

export const createUser = (data) => {
  return API.post("/user", data);
};

export const getDashboard = (userId) => {
  return API.get(`/dashboard/${userId}`);
};

export const deposit = (userId, amount) => {
  return API.post(`/deposit/${userId}`, { amount });
};

export const withdraw = (userId, amount, bankId) => {
  return API.post(`/withdraw/${userId}`, { amount, bankId });
};

export const addBank = (userId, bankData) => {
  console.log(userId, bankData);

  return API.post(`/bank/${userId}`, bankData);
};

export const getBanks = (userId) => {
  return API.get(`/bank/${userId}`);
};
