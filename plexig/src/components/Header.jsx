// Header.jsx
import React from 'react';
import { FaPhoneAlt, FaFacebookF, FaInstagram, FaFacebookMessenger, FaTwitter } from 'react-icons/fa';
import { HiOutlineMapPin } from 'react-icons/hi2';

const Header = ({ onNavigate }) => {
  return (
    <header className="bg-[#fdf3f5] text-[#0e1b4d] text-sm font-medium">
      <div className="flex justify-between items-center px-6 py-2 border-b border-[#e6d9db]">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <FaPhoneAlt className="text-md" />
            <span>+91 123456789</span>
          </div>
          <div className="flex items-center gap-1">
            <HiOutlineMapPin className="text-lg" />
            <span>Beverley, New York 224 USA</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span>Find us on :</span>
          <FaFacebookF className="cursor-pointer hover:text-[#c45d67]" />
          <FaInstagram className="cursor-pointer hover:text-[#c45d67]" />
          <FaFacebookMessenger className="cursor-pointer hover:text-[#c45d67]" />
          <FaTwitter className="cursor-pointer hover:text-[#c45d67]" />
        </div>
      </div>

      <div className="flex justify-between items-center px-6 py-3">
        <div className="flex items-center gap-2">
          <img src="/images/logo.png" alt="logo" className="h-[44px] w-[71px] ml-10" />
        </div>

        <nav className="flex gap-6 text-[15px]">
          <a href="#" className="text-[#c45d67] font-semibold">Home</a>
          <button onClick={() => onNavigate('features')}>Features</button>
          <a href="#">Community</a>
          <a href="#">Blog</a>
          <a href="#">Pages</a>
          <a href="#">Contact</a>
        </nav>

        <div className="flex items-center gap-4">
         <button onClick={() => onNavigate('login')} className="hover:text-[#c45d67]">
  Log In
</button>
          <a href="#" className="hover:text-[#c45d67]">Help</a>
       <button
  onClick={() => onNavigate('register')}
  className="bg-[#c45d67] text-white px-4 py-2 rounded-md hover:bg-[#a34755]"
>
  Register
</button>


        </div>
      </div>
    </header>
  );
};

export default Header;

