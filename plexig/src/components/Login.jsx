import React, { useState } from 'react';
import { FaGoogle, FaFacebookF, FaApple } from 'react-icons/fa';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '', remember: false });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!form.email) newErrors.email = 'Email is required';
    if (!form.password) newErrors.password = 'Password is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    console.log('Logging in...', form);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-md max-w-sm w-full border"
      >
        <h2 className="text-2xl font-semibold text-center text-[#c45d67] mb-6">Login</h2>

        <div className="mb-4">
          <label className="block mb-1 text-sm font-medium">Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className={`w-full border ${
              errors.email ? 'border-red-400' : 'border-gray-300'
            } rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#c45d67]`}
          />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
        </div>

        <div className="mb-4">
          <label className="block mb-1 text-sm font-medium">Password</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            className={`w-full border ${
              errors.password ? 'border-red-400' : 'border-gray-300'
            } rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#c45d67]`}
          />
          {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
        </div>

        <div className="flex items-center justify-between mb-4 text-sm">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              name="remember"
              checked={form.remember}
              onChange={handleChange}
              className="text-[#c45d67]"
            />
            Remember me
          </label>
          <button type="button" className="text-[#c45d67] hover:underline">
            Forget password?
          </button>
        </div>

        <button
          type="submit"
          className="bg-[#c45d67] text-white w-full py-2 rounded hover:bg-[#a34755] transition"
        >
          Log In
        </button>

        <div className="my-6 border-t text-center text-sm text-gray-400">or</div>

        <div className="flex flex-col gap-3">
          <button
            type="button"
            className="flex items-center justify-center gap-2 border rounded py-2 text-sm hover:bg-gray-100"
          >
            <FaGoogle className="text-lg" />
            Continue with Google
          </button>
          <button
            type="button"
            className="flex items-center justify-center gap-2 border rounded py-2 text-sm hover:bg-gray-100"
          >
            <FaFacebookF className="text-lg text-blue-600" />
            Continue with Facebook
          </button>
          <button
            type="button"
            className="flex items-center justify-center gap-2 border rounded py-2 text-sm hover:bg-gray-100"
          >
            <FaApple className="text-lg" />
            Continue with Apple
          </button>
        </div>

        <p className="text-center text-sm mt-6">
          Don’t you have an account?{' '}
          <span className="text-[#c45d67] cursor-pointer hover:underline">Sign Up</span>
        </p>
      </form>
    </div>
  );
};

export default Login;
