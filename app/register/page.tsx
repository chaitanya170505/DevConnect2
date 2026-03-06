// app/register/page.tsx
"use client";

import { useState, useEffect } from "react";
import InputField from "@/components/InputField";
import { useRouter } from "next/navigation";
import Link from "next/link";

const RegisterPage = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({ username: "", email: "", password: "" });
  const [message, setMessage] = useState("");

  // Redirect if already logged in
  useEffect(() => {
    if (localStorage.getItem("isLoggedIn")) {
      router.push("/");
    }
  }, [router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async () => {
    const res = await fetch("http://localhost:8080/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
    const data = await res.text();
    setMessage(data);
    if (res.ok) {
      router.push("/login");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 p-6 border rounded shadow-lg bg-white">
      <h1 className="text-3xl font-bold mb-6 text-emerald-600">Register</h1>
      <InputField label="Username" name="username" value={formData.username} onChange={handleChange} />
      <InputField label="Email" name="email" value={formData.email} onChange={handleChange} type="email" />
      <InputField label="Password" name="password" value={formData.password} onChange={handleChange} type="password" />
      <button
        onClick={handleRegister}
        className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-4 py-2 rounded w-full transition"
      >
        Register
      </button>
      {message && <p className="mt-4 text-center text-red-500">{message}</p>}

      <p className="mt-6 text-center text-gray-600">
        Already have an account?{" "}
        <Link href="/login" className="text-blue-500 hover:underline font-semibold">
          Login
        </Link>
      </p>
    </div>
  );
};

export default RegisterPage;