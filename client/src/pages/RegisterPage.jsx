import { useState } from "react";
import {useAuth} from "../context/AuthContext"
import { Wallet } from "lucide-react";


const RegisterPage = ({ onSwitchToLogin }) => {

    const {register} = useAuth()
    const [formData, setFormData] = useState({name: "", email: "", password: ""})
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)

    // This single function updates any input field in my form without wiping out the other fields. 
    const handleChange = (e) => {
      setFormData((prev) => ({...prev, [e.target.name]: e.target.value}))
    }

    const handleSubmit = async (e) => {
      e.preventDefault()
      setError("")
      setLoading(true)

      try {
        await register(formData)
      } catch (error) {
        setError(error.message)
      } finally{
        setLoading(false)
      }
    }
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
        {
          error && (
            <div className="mb-4 rounded-lg border border-red-200  bg-red-50 px-4 py-2.5 text-red-700 dark:border-red-900/50 dark:text-red-300">
              {error}
            </div>
          )
        }
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label>Name</label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="Your name"
              className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-emerald-500 dark:border-gray-700 dark:bg-gray-800"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Email</label>
            <input
              type="email"
              name="email"
              required
              placeholder="your@emailexample.com"
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-emerald-500 dark:border-gray-700 dark:bg-gray-800"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Password</label>
            <input
              type="password"
              name="password"
              required
              minLength={6}
              value={formData.password}
              onChange={handleChange}
              placeholder="Crate your own new password"
              className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-emerald-500 dark:border-gray-700 dark:bg-gray-800"
            />
          </div>
          <button
            type="submit"
            className="cursor-pointer font-medium text-emerald-600 hover:underline dark:text-emerald-400"
          >
            {loading ? "Creating account...": "Register"}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
          Already have an account?{" "}
          <button
          className="cursor-pointer font-medium text-emerald-600 hover:underline dark:text-emerald-400"
          onClick={onSwitchToLogin}
          >Sing in</button>
          </p>
      </div>
    </div>
  );
};

export default RegisterPage;
