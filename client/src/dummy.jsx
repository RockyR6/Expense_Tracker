import React, { useState } from "react";
import { Wallet } from "lucide-react";
import { useAuth } from "../context/AuthContext"; // <-- Import centralized hook

const Register = ({ onSwitchToLogin }) => {
  const { register } = useAuth(); // <-- Get register function
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await register(formData); // <-- Clean single-line API call
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
}
  // ... rest of your JSX stays identical
