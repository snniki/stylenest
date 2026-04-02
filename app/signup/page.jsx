"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SignupPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Something went wrong");
        setLoading(false);
        return;
      }

      router.push("/login");
    } catch {
      setError("Network error");
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: "url('/bg.png')" }}
    >
      <div className="w-full max-w-md bg-[#FFF9F7] rounded-xl shadow-lg p-8">

        {/* Logo */}
        <div className="flex justify-center mt-1 mb-3">
          <img src="/logo.png" alt="StyleNest logo" className="w-36" />
        </div>

        {/* Title */}
        <h2 className="text-xl font-medium text-center text-black mb-3">
          Create your account
        </h2>

        {error && (
          <p className="text-sm text-red-600 text-center mb-3">
            {error}
          </p>
        )}

        <form className="space-y-4" onSubmit={handleSubmit}>

          {/* Name */}
          <div>
            <label className="text-sm text-black block mb-1">Name</label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              className="w-full px-3 py-2 border rounded-md text-black"
            />
          </div>

          {/* Email */}
          <div>
            <label className="text-sm text-black block mb-1">Email Address</label>
            <input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full px-3 py-2 border rounded-md text-black"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="text-sm text-black block mb-1">Phone No</label>
            <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter your phone"
              className="w-full px-3 py-2 border rounded-md text-black"
            />
          </div>

          {/* Password */}
          <div>
            <label className="text-sm text-black block mb-1">Password</label>
            <input
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className="w-full px-3 py-2 border rounded-md text-black"
            />
          </div>

          {/* Create Account */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 bg-black text-white rounded-md cursor-pointer"
          >
            {loading ? "Creating account..." : "Create Account"}
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3 my-4">
            <div className="flex-1 h-px bg-gray-300" />
            <span className="text-sm text-gray-400">or</span>
            <div className="flex-1 h-px bg-gray-300" />
          </div>

          {/* Google */}
          <button
            type="button"
            className="w-full flex items-center justify-center gap-3 py-2 bg-gray-100 rounded-md text-black cursor-pointer"
          >
            <img src="/google.png" className="w-4 h-4" />
            Continue with Google
          </button>

          {/* Apple */}
          <button
            type="button"
            className="w-full flex items-center justify-center gap-3 py-2 bg-gray-100 rounded-md text-black cursor-pointer"
          >
            <img src="/apple.png" className="w-4 h-4" />
            Continue with Apple
          </button>

          {/* Go to Login */}
          <p className="text-sm text-center text-gray-600 mt-4">
            Already have an account?{" "}
            <span
              onClick={() => router.push("/login")}
              className="text-blue-600 underline cursor-pointer"
            >
              Login
            </span>
          </p>

        </form>
      </div>
    </div>
  );
}
