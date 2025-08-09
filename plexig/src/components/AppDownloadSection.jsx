import React from "react";
import appStore from "../assets/app-store.png";
import googlePlay from "../assets/google-play.png";
import phoneMockup from "../assets/phone-mockup.png"; 

const AppDownloadSection = () => {
  return (
    <section className="bg-[#f9f1f3] py-16 px-4 max-w-[1440px] mx-auto">
      <div className="flex flex-col-reverse md:flex-row items-center gap-10 px-4 md:px-10">
        {/* Left: Text Content */}
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0e1b4d] mb-4">
            Download App Our Soulsync
          </h2>
          <h3 className="text-2xl font-semibold text-[#0e1b4d] mb-4">
            Easy Connect to Everyone
          </h3>
          <p className="text-[#0e1b4d] text-base md:text-lg mb-6 max-w-md mx-auto md:mx-0">
            All it takes is 30 seconds to download. Fast, simple & delightful.
            Meet genius people near you. Find meaningful connection effortless.
            Your perfect match is just a click away.
          </p>
          <div className="flex justify-center md:justify-start gap-4">
            <a href="#">
              <img src={appStore} alt="App Store" className="w-40 hover:scale-105 transition-transform" />
            </a>
            <a href="#">
              <img src={googlePlay} alt="Google Play" className="w-40 hover:scale-105 transition-transform" />
            </a>
          </div>
        </div>

        {/* Right: Phone Mockup */}
        <div className="flex-1 relative">
          <img
            src={phoneMockup}
            alt="App Preview"
            className="w-full max-w-sm mx-auto md:mx-0 drop-shadow-xl "
          />
          <div className="absolute top-0 right-0 hidden md:block">
            <div className="w-16 h-16 bg-pink-300 opacity-40 rounded-full">
                <img
            src="/images/heart2.png"
            className="absolute bottom-4 right-8 w-20 h-20"
            alt="heart"
          />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppDownloadSection;

