"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();

  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: emailOrPhone,
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Login failed");
        setLoading(false);
        return;
      }

      // ✅ SUCCESS → redirect to home page
      router.push("/home");

    } catch (err) {
      setError("Network error");
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: "url('/bg.png')" }}
    >
      {/* Login Card */}
      <div className="w-full max-w-md bg-[#FFF9F7] rounded-xl shadow-lg p-8">

        {/* Logo */}
        <div className="flex justify-center mt-1 mb-2">
          <img src="/logo.png" alt="StyleNest logo" className="w-36" />
        </div>

        {/* Welcome Text */}
        <h2 className="text-2xl font-medium text-center text-black mb-2">
          Welcome Back
        </h2>
        <p className="text-sm text-gray-500 text-center mb-6">
          Sign in to your account to continue
        </p>

        {error && (
          <p className="text-sm text-red-600 text-center mb-4">
            {error}
          </p>
        )}

        <form className="space-y-4" onSubmit={handleSubmit}>

          {/* Email / Phone */}
          <div>
            <label className="block text-sm text-black mb-1">
              Email / Phone no
            </label>
            <input
              type="text"
              placeholder="Enter your email / phone"
              value={emailOrPhone}
              onChange={(e) => setEmailOrPhone(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-black placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-black"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm text-black mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-black placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-black"
            />
          </div>

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 bg-black text-white rounded-md mt-4 cursor-pointer"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px bg-gray-300" />
            <span className="text-sm text-gray-400">or</span>
            <div className="flex-1 h-px bg-gray-300" />
          </div>

          {/* Google */}
          <button
            type="button"
            className="w-full flex items-center justify-center gap-3 py-2 bg-gray-100 rounded-md text-sm text-black hover:bg-gray-200"
          >
            <img src="/google.png" alt="Google" className="w-4 h-4" />
            Continue with Google
          </button>

          {/* Apple */}
          <button
            type="button"
            className="w-full flex items-center justify-center gap-3 py-2 bg-gray-100 rounded-md text-sm text-black hover:bg-gray-200"
          >
            <img src="/apple.png" alt="Apple" className="w-4 h-4" />
            Continue with Apple
          </button>

          {/* Create Account */}
          <p className="text-sm text-center mt-6">
            <span className="text-gray-500">
              Never had an account?
            </span>{" "}
            <Link
              href="/signup"
              className="text-blue-600 underline cursor-pointer"
            >
              Create an account
            </Link>
          </p>

        </form>
      </div>
    </div>
  );
}
