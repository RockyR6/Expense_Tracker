import { useState } from "react";
import {useAuth} from "../context/AuthContext"
import { Wallet } from "lucide-react";


const RegisterPage = ({ onSwitchToLogin }) => {

    const {register} = useAuth()
    const [formData, setFormData] = useState({name: "", email: "", password: ""})
  return (
    <div className="flex min-h-screen justify-center items-center bg-gray-50 p-4 text-gray-900 dark:bg-gray-950 dark:text-gray-100">
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-emerald-500 p-2.5 text-white">
            <Wallet size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold">Create Account</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Start tracking with spendwise
            </p>
          </div>
        </div>
        <form className="space-y-4">
          <div>
            <label>Name</label>
            <input
              type="text"
              name="name"
              required
              placeholder="Your name"
              className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-emerald-500 dark:border-gray-700 dark:bg-gray-800"
            />
          </div>
          <div>
            <label>Email</label>
            <input
              type="text"
              name="email"
              required
              placeholder="Your Email"
              className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-emerald-500 dark:border-gray-700 dark:bg-gray-800"
            />
          </div>
          <div>
            <label>Password</label>
            <input
              type="text"
              name="Password"
              required
              placeholder="Crate your own new password"
              className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-emerald-500 dark:border-gray-700 dark:bg-gray-800"
            />
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
