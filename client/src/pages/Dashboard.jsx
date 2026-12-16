import {useEffect, useState} from "react";
import AllTypeMoneyShowCard from "../components/dashboard/AllTypeMoneyShowCard";
import Sidebar from "../components/dashboard/Sidebar";
import { Moon, Sun } from "lucide-react";

const Dashboard = () => {
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("theme") === "dark"
  )

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode)
    localStorage.setItem("theme", darkMode ? "dark" : "light")
  }, [darkMode])

  return (
    <div className="flex min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-950 dark:text-gray-100">
      {/* Left: Sidebar */}
      <Sidebar />
      <div className="flex flex-1 flex-col">
        <div className="flex items-center justify-between p-5 border-b border-gray-300">
          <div>
            <h1 className="font-bold text-2xl">Dashboard</h1>
            <p className="text-gray-500">Manage your personal finances!</p>
          </div>
          <div className="flex items-center gap-3">
            {/* Dark Mode Toggle Button */}
            <button
              className="p-3 rounded-lg border border-gray-200 bg-gray-100 text-gray-700 hover:bg-gray-200 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700 cursor-pointer"
              onClick={() => setDarkMode(!darkMode)}
            >{darkMode ? <Sun size={20} /> : <Moon size={20} />}</button>
            <button className="bg-green-400 text-amber-950 rounded-lg p-3">
            + Add Expense
          </button>
          </div>
        </div>

        <div>
          <div className="p-5">
            <h2 className="font-bold">Overview</h2>
            <p className=" text-gray-700">
              Here's a summary of your financial activities.
            </p>
          </div>
          <div className="grid grid-cols-3">
            <AllTypeMoneyShowCard />
            <AllTypeMoneyShowCard />
            <AllTypeMoneyShowCard />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
