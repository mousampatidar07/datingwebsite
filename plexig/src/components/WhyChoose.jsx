import React from 'react';

const WhyChoose = () => {
  return (
    <section className="bg-[#f9f1f3] py-16 px-4 max-w-[1440px] mx-auto">
      
      <div className="text-center mb-12">
        <h4 className="text-[#0e1b4d] text-lg font-semibold">Our Website</h4>
        <h2 className="text-3xl md:text-4xl font-bold text-[#0e1b4d] mt-2">
          Why Choose Soulsync
        </h2>
        <div className="flex justify-center mt-2">
          <div className="w-16 h-[2px] bg-[#c45d67] mr-1 mt-2"></div>
          <span className="text-[#c45d67] text-xl">💗</span>
          <div className="w-16 h-[2px] bg-[#c45d67] ml-1 mt-2"></div>
        </div>
      </div>

     
      <div className="flex flex-col md:flex-row items-center gap-10 px-4 md:px-10">
      
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-6">
          
          <div className="border border-[#b97b95] rounded-md p-4">
            <h3 className="font-bold text-[#0e1b4d] text-lg mb-2">Simple to Use</h3>
            <p className="text-[#0e1b4d] text-sm">
              Soulsync is very easy to use. Just choose your and your partner’s gender, age, and location, and you’re all set!
            </p>
          </div>

      
          <div className="border border-[#b97b95] rounded-md p-4">
            <h3 className="font-bold text-[#0e1b4d] text-lg mb-2">Cool Community</h3>
            <p className="text-[#0e1b4d] text-sm">
              Besides being the #1 dating service, we have a supportive and understanding community that’s always ready to help.
            </p>
          </div>

          
          <div className="sm:col-span-2 border border-[#b97b95] rounded-md p-4">
            <h3 className="font-bold text-[#0e1b4d] text-lg mb-2">Smart Matching</h3>
            <p className="text-[#0e1b4d] text-sm">
              Our matching system is based on geolocation and interests. It helps you find the best people to meet or spend time with.
            </p>
          </div>
        </div>

        
        <div className="flex-1 relative">
          <img
            src="/images/girl2.png"
            alt="Couple"
            className="rounded-lg w-full max-w-md mx-auto shadow-xl"
          />
          <button className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 bg-[#c45d67] rounded-full flex items-center justify-center shadow-md hover:scale-105 transition-transform">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M6 4l10 6-10 6V4z" />
              </svg>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
