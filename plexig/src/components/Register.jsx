import React, { useState } from 'react';
import { FaUpload } from 'react-icons/fa';

const Register = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    file: null,
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const err = {};
    if (!form.name) err.name = 'Name is required';
    if (!form.email) err.email = 'Email is required';
    if (!form.phone) err.phone = 'Phone number is required';
    if (!form.password) err.password = 'Password is required';
    if (form.password !== form.confirmPassword)
      err.confirmPassword = 'Passwords do not match';
    if (!form.file) err.file = 'Please upload your ID';

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'file' ? files[0] : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    console.log('Registering user:', form);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-md max-w-sm w-full border"
      >
        <h2 className="text-2xl font-semibold text-center text-[#c45d67] mb-6">Register</h2>

        <div className="mb-4">
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Name"
            className={`w-full border ${
              errors.name ? 'border-red-400' : 'border-gray-300'
            } rounded px-3 py-2 text-sm focus:outline-none`}
          />
          {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
        </div>

        {/* Email */}
        <div className="mb-4">
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            className={`w-full border ${
              errors.email ? 'border-red-400' : 'border-gray-300'
            } rounded px-3 py-2 text-sm`}
          />
          {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
        </div>

        <div className="mb-4 flex">
          <span className="border border-r-0 border-gray-300 px-3 py-2 text-sm rounded-l bg-gray-100">🇺🇸 +1</span>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="9123445677"
            className={`w-full border ${
              errors.phone ? 'border-red-400' : 'border-gray-300'
            } rounded-r px-3 py-2 text-sm`}
          />
        </div>
        {errors.phone && <p className="text-xs text-red-500 mb-2">{errors.phone}</p>}

        {/* Password */}
        <div className="mb-4">
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Password"
            className={`w-full border ${
              errors.password ? 'border-red-400' : 'border-gray-300'
            } rounded px-3 py-2 text-sm`}
          />
          {errors.password && <p className="text-xs text-red-500">{errors.password}</p>}
        </div>

        {/* Confirm Password */}
        <div className="mb-4">
          <input
            type="password"
            name="confirmPassword"
            value={form.confirmPassword}
            onChange={handleChange}
            placeholder="Confirm Password"
            className={`w-full border ${
              errors.confirmPassword ? 'border-red-400' : 'border-gray-300'
            } rounded px-3 py-2 text-sm`}
          />
          {errors.confirmPassword && <p className="text-xs text-red-500">{errors.confirmPassword}</p>}
        </div>

        {/* File Upload */}
        <div className="mb-4">
          <label className="flex items-center justify-center gap-2 border border-[#c45d67] text-[#c45d67] rounded py-2 cursor-pointer text-sm">
            <FaUpload /> Upload ID
            <input
              type="file"
              name="file"
              onChange={handleChange}
              className="hidden"
            />
          </label>
          {errors.file && <p className="text-xs text-red-500 mt-1">{errors.file}</p>}
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="bg-[#c45d67] text-white w-full py-2 rounded hover:bg-[#a34755] transition"
        >
          Sign Up
        </button>

        <p className="text-center text-sm mt-4">
          Already have an account?{' '}
          <span className="text-[#c45d67] cursor-pointer hover:underline">Login</span>
        </p>
      </form>
    </div>
  );
};

export default Register;
