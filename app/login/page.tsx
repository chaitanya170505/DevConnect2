// app/login/page.tsx
"use client";

import { useState, useEffect } from "react";
import InputField from "@/components/InputField";
import { useRouter } from "next/navigation";
import Link from "next/link";

const LoginPage = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({ email: "", password: "" });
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

  const handleLogin = async () => {
    const res = await fetch("http://localhost:8080/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
    const data = await res.text();
    setMessage(data);
    if (data === "Login Successful") {
      localStorage.setItem("isLoggedIn", "true");
      router.push("/");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 p-6 border rounded shadow-lg bg-white">
      <h1 className="text-3xl font-bold mb-6 text-emerald-600">Login</h1>
      <InputField label="Email" name="email" value={formData.email} onChange={handleChange} type="email" />
      <InputField label="Password" name="password" value={formData.password} onChange={handleChange} type="password" />
      <button
        onClick={handleLogin}
        className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-4 py-2 rounded w-full transition"
      >
        Login
      </button>
      {message && <p className="mt-4 text-center text-red-500">{message}</p>}

      <p className="mt-6 text-center text-gray-600">
        Don't have an account?{" "}
        <Link href="/register" className="text-blue-500 hover:underline font-semibold">
          Register
        </Link>
      </p>
    </div>
  );
};

export default LoginPage;