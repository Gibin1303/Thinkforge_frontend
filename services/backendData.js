import { addBank, deposit, getBanks, getDashboard, withdraw } from "./walletService";

export const getDashBoard = async (userId) => {
  try {
    const res = await getDashboard(userId);
    console.log("res.data:", res.data); // paste what this prints

    return res.data;
  } catch (err) {
    console.error(err);
    alert("Error getting Dashboard");
    return null;
  }
};

export const addToWallet = async (userId, amount) => {
  try {
    const res = await deposit(userId, amount);

    return res.data;
  } catch (err) {
    console.error(err);
    alert("Error Add amount");
    return null;
  }
};

export const addBankData = async (userId, bankData) => {
  try {
    const res = await addBank(userId, bankData)

    return res.data;
  } catch (err) {
    console.error(err);
    // alert("Error Add Bank");
    return null;
  }
};


export const getBankData = async (userId) => {
  try {
    const res = await getBanks(userId)

    return res.data;
  } catch (err) {
    console.error(err);
    // alert("Error Add Bank");
    return null;
  }
};


export const withDrawMoney = async (userId, amount, bankId) => {
  try {
    const res = await withdraw(userId, amount, bankId)

    return res.data;
  } catch (err) {
    console.error(err);
    // alert("Error Add Bank");
    return null;
  }
};
