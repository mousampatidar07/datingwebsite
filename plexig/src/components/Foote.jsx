import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 py-8 px-4 md:px-12 max-w-[1440px] mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-center border-b border-gray-200 pb-4 mb-8 text-[#0e1b4d] text-sm">
        <div className="flex items-center gap-2 mb-2 md:mb-0">
          <span className="text-xl">📞</span>
          <span className="font-medium">+91 123456789</span>
        </div>
        <div className="flex items-center gap-2 mb-2 md:mb-0">
          <span className="text-xl">✉️</span>
          <span className="font-medium">soulsyc@example.com</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xl">📍</span>
          <span className="font-medium">Beverley, New York 224 USA</span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-10 text-[#0e1b4d]">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-4">
            <img src="/images/logo.png" alt="SoulSync Logo" className="h-10" />
            <h1 className="text-2xl font-semibold tracking-wider">SoulSync</h1>
          </div>
          <p className="text-sm leading-relaxed max-w-sm">
            Lorem ipsum dolor sit amet consectetur. Auctor eget bibendum facilisis libero etiam sed donec aliquam sed. Risus tortor a malesuada in tortor. Mauris at aliquet facilisis nisi enim lectus nibh. Felis felis lacus dictum tellus pharetra gravida duis egestas.
          </p>
        </div>

        <div className="flex-1">
          <h2 className="text-xl font-bold mb-4">Our Recent News</h2>
          {[0, 1, 2].map((item, i) => (
            <div key={i} className="flex items-center gap-4 mb-4">
              <img
                src="/images/members/m1.png"
                alt="Samantha Lee"
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <h3 className="font-semibold text-sm">Samantha Lee</h3>
                <p className="text-xs text-gray-600">
                  {i === 0 ? 'Active' : `${i * 2 + 1} Hours Ago`}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex-1">
          <h2 className="text-xl font-bold mb-4">Our Newsletter Signup</h2>
          <p className="text-sm mb-4">
            By Subscribing to our mailing list you will always be update with the latest news from us.
          </p>
          <form className="flex flex-col gap-4">
            <input
              type="email"
              placeholder="Enter email"
              className="border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#c45d67]"
            />
            <button
              type="submit"
              className="bg-[#c45d67] text-white py-2 rounded-md hover:bg-[#a84850] transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>

      <div className="text-center text-sm text-gray-500 mt-12">
        Copyright © 2024 Soulsync Dating App All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
