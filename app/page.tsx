// app/page.tsx
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

const HomePage = () => {
  const router = useRouter();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (!isLoggedIn) {
      router.push("/login");
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    router.push("/login");
  };

  return (
    <div className="max-w-md mx-auto mt-20 p-6 border rounded shadow-lg text-center bg-white">
      <h1 className="text-3xl font-bold mb-4 text-emerald-600">Welcome Home!</h1>
      <p className="text-gray-700">You have successfully logged in.</p>
      <button
        onClick={handleLogout}
        className="mt-6 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded font-semibold transition"
      >
        Logout
      </button>
    </div>
  );
};

export default HomePage;