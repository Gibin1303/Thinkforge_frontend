import React, { useEffect, useState } from "react";
import AccountCard from "./components/Accountcard";
import Section from "./components/Section";
import SmallStat from "./components/SmallStat";
import Transaction from "./components/Transaction";
import Navbar from "./components/Navbar";
import {
  addBankData,
  addToWallet,
  getBankData,
  getDashBoard,
  withDrawMoney,
} from "../services/backendData";

export default function Dashboard() {
  const [dashBoard, setDashboard] = useState(null);
  const [amount, setAmount] = useState("");
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [openDeposit, setOpenDeposit] = useState(false);
  const [openAddBank, setOpenAddBank] = useState(false);
  const [showWithdraw, setShowWithdraw] = useState(false);
  const [bankDataAll, setAllBanksData] = useState([]);
  const [selectedBankId, setSelectedBankId] = useState(null);

  const [bankData, setBankData] = useState({
    bankName: "",
    accountNumber: "",
    ifsc: "",
  });

  const getUserId = () => localStorage.getItem("userId");

  const dashBoardData = async () => {
    const data = await getDashBoard(getUserId());
    if (data) setDashboard(data);
  };

  const getAllBanks = async () => {
    const userId = getUserId();
    if (!userId) return;
    const data = await getBankData(userId);
    setAllBanksData(data || []);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBankData((prev) => ({ ...prev, [name]: value }));
  };

  const addNewBank = async () => {
    const userId = getUserId();
    if (!userId) return;

    const { bankName, accountNumber, ifsc } = bankData;
    if (!bankName || !accountNumber || !ifsc) return;

    await addBankData(userId, bankData);
    await getAllBanks();

    setBankData({
      bankName: "",
      accountNumber: "",
      ifsc: "",
    });

    setOpenAddBank(false);
  };

  const addMoney = async () => {
    const userId = getUserId();
    if (!amount || amount <= 0) return;

    await addToWallet(userId, Number(amount));
    await dashBoardData();

    setAmount("");
    setOpenDeposit(false);
  };

  const handleWithdraw = async () => {
    const userId = getUserId();
    if (!selectedBankId) return;
    if (!withdrawAmount || withdrawAmount <= 0) return;

    const res = await withDrawMoney(
      userId,
      Number(withdrawAmount),
      selectedBankId,
    );

    if (res) {
      await dashBoardData();
      await getAllBanks();
      setWithdrawAmount("");
      setShowWithdraw(false);
    }
  };

  useEffect(() => {
    dashBoardData();
    getAllBanks();
  }, []);

  // if (!dashBoard) {
  //   return (
  //     <div className="min-h-screen bg-black text-white flex items-center justify-center gap-10">
  //       Loading...
  //     </div>
  //   );
  // }


  if (!dashBoard) {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar dashBoardData={dashBoardData}/>
      <div className="flex items-center justify-center h-[80vh]">
        Loading...
      </div>
    </div>
  );
}

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <Navbar />

      <div className="max-w-7xl mx-auto space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-6">
            <div className="bg-zinc-900 rounded-2xl p-6 shadow-lg">
              <h2 className="text-gray-400 text-sm">Total Balance</h2>

              <h1 className="text-4xl font-bold text-emerald-400 mt-2">
                ${dashBoard.totalBalance}
              </h1>

              <p className="text-gray-500 text-sm mt-1">
                +20.1% from last month
              </p>

              <div className="flex gap-3 mt-6 flex-wrap">
                <button
                  onClick={() => setOpenDeposit(true)}
                  className="bg-white text-black px-4 py-2 rounded-lg font-medium"
                >
                  Add to wallet
                </button>

                <button
                  onClick={() => setShowWithdraw((prev) => !prev)}
                  className="bg-zinc-800 px-4 py-2 rounded-lg"
                >
                  Withdraw
                </button>

                <button
                  className="bg-zinc-800 px-4 py-2 rounded-lg"
                  onClick={() => setOpenAddBank(true)}
                >
                  Add New Account
                </button>
              </div>

              {showWithdraw && (
                <div className="flex gap-3 mt-4">
                  <input
                    type="number"
                    placeholder="Amount"
                    value={withdrawAmount}
                    onChange={(e) => setWithdrawAmount(e.target.value)}
                    className="bg-zinc-800 px-3 py-2 rounded-lg outline-none"
                  />

                  <button
                    onClick={handleWithdraw}
                    className="bg-emerald-500 text-black px-4 py-2 rounded-lg"
                  >
                    Confirm
                  </button>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4 mt-6">
                <SmallStat
                  title="Referral"
                  amount={dashBoard.referralBalance}
                />
                <SmallStat title="Bonus" amount={dashBoard.bonusBalance} />
              </div>
            </div>

            <Section title="Associated Bank Accounts">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {bankDataAll.map((bank) => (
                  <div
                    key={bank._id}
                    onClick={() => setSelectedBankId(bank._id)}
                    className={`cursor-pointer ${
                      selectedBankId === bank._id
                        ? "ring-2 ring-emerald-400"
                        : ""
                    }`}
                  >
                    <AccountCard bank={bank.bankName} amount={bank.balance} />
                  </div>
                ))}
              </div>
            </Section>

            <Section title="Wallet Accounts">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <AccountCard bank="Wallet A" amount="10000" />
                <AccountCard bank="Wallet B" amount="5000" />
                <AccountCard bank="Wallet C" amount="5000" />
                <AccountCard bank="Wallet D" amount="8000" />
              </div>
            </Section>
          </div>

          <div className="flex flex-col gap-6">
            <div className="bg-zinc-900 rounded-2xl p-6 shadow-lg">
              <h2 className="text-gray-400 text-sm mb-4">
                Overall Wallet Chart
              </h2>

              <div className="flex items-end gap-1 h-48">
                {[...Array(50)].map((_, i) => (
                  <div
                    key={i}
                    className="bg-emerald-400 w-2"
                    style={{ height: `${Math.random() * 100}%` }}
                  />
                ))}
              </div>
            </div>

            <div className="bg-zinc-900 rounded-2xl p-6 shadow-lg">
              <h2 className="text-gray-300 text-3xl mb-4 font-bold">
                Transaction History
              </h2>

              <Transaction
                title="Added to Wallet"
                amount="+₹10,000"
                status="Success"
              />

              <Transaction title="Withdrawn" amount="₹2,000" status="Success" />

              <Transaction
                title="Added to Wallet"
                amount="+₹5,000"
                status="Success"
              />
            </div>
          </div>
        </div>

        {openAddBank && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center">
            <div className="bg-zinc-900 p-6 rounded-2xl w-80">
              <input
                name="bankName"
                placeholder="Bank Name"
                value={bankData.bankName}
                onChange={handleChange}
                className="w-full mb-2 bg-zinc-800 p-2 rounded"
              />

              <input
                name="accountNumber"
                placeholder="Account Number"
                value={bankData.accountNumber}
                onChange={handleChange}
                className="w-full mb-2 bg-zinc-800 p-2 rounded"
              />

              <input
                name="ifsc"
                placeholder="IFSC"
                value={bankData.ifsc}
                onChange={handleChange}
                className="w-full mb-4 bg-zinc-800 p-2 rounded"
              />

              <button
                onClick={addNewBank}
                className="bg-emerald-500 text-black px-4 py-2 rounded w-full"
              >
                Add Bank
              </button>
            </div>
          </div>
        )}

        {openDeposit && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center">
            <div className="bg-zinc-900 p-6 rounded-2xl w-80">
              <input
                type="number"
                placeholder="Amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full mb-4 bg-zinc-800 p-2 rounded"
              />

              <button
                onClick={addMoney}
                className="bg-emerald-500 text-black px-4 py-2 rounded w-full"
              >
                Add Money
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
