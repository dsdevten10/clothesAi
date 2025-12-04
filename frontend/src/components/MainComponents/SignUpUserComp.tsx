import { useState } from "react";

export default function SignUpUserComp() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="w-full min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-6">
        <h2 className="text-2xl font-bold text-center mb-4">SignUp: User</h2>

        <div className="flex flex-col gap-4">
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Name"
            className="rounded-xl border p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            type="email"
            className="rounded-xl border p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <input
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Password"
            type="password"
            className="rounded-xl border p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <button className="mt-2 rounded-xl bg-blue-600 hover:bg-blue-700 w-full py-2 text-white text-md transition">
            Create Account
          </button>

          <div className="flex items-center gap-2 my-4">
            <div className="flex-1 h-px bg-gray-300"></div>
            <span className="text-gray-500 text-sm">or</span>
            <div className="flex-1 h-px bg-gray-300"></div>
          </div>

          <button className="w-full rounded-xl border py-2 flex items-center justify-center gap-2 hover:bg-gray-100 transition">
            <span className="text-xl">🌐</span>
            Sign up with Google
          </button>
        </div>
      </div>
    </div>
  );
}