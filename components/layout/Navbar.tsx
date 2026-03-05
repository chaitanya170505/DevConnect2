"use client";

import Link from "next/link";

const Navbar = () => {
  return (
    <div className="w-full h-16 bg-white shadow-md flex items-center justify-between px-8">
      <Link href="/" className="text-xl font-bold text-blue-600">
        SocialApp
      </Link>

      <div className="flex gap-6 items-center">
        <Link href="/">Home</Link>
        <Link href="/login">Login</Link>
        <Link href="/register">Register</Link>
      </div>
    </div>
  );
};

export default Navbar;