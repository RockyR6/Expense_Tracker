import React from "react";
import AllTypeMoneyShowCard from "../components/dashboard/AllTypeMoneyShowCard";
import Sidebar from "../components/dashboard/Sidebar";

const Dashboard = () => {
  return (
    <>
      <div className="flex items-center justify-between p-5 border-b border-gray-300">
        <Sidebar/>
        <div className="">
          
          <h1 className="font-bold text-2xl">Dashboard</h1>
          <p className="text-gray-500">Manage your personal finances!</p>
        </div>
        <button className="bg-green-400 text-amber-950 rounded-lg p-3">+ Add Expense</button>
      </div>
      <div>
        <div className="p-5">
            <h2 className="font-bold">Overview</h2>
            <p className=" text-gray-700">Here's a summary of your financial activities.</p>
        </div>
        <div className="grid grid-cols-3">
          <AllTypeMoneyShowCard/>
          <AllTypeMoneyShowCard/>
          <AllTypeMoneyShowCard/>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
