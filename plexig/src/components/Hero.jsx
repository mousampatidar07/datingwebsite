import React from 'react';

const Hero = () => {
  return (
    <section className="bg-[#fdf3f5] py-16 px-6">
      <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center gap-10">
        <div className="flex-1">
          <h1 className="text-4xl md:text-5xl font-bold text-[#0e1b4d] leading-tight mb-6">
            New <br />
            Unforgettable <br />
            <span className="text-[#0e1b4d]">dating.</span>
          </h1>
          <p className="text-[#0e1b4d] text-base md:text-lg">
            Still looking for your significant other? Loven is the place for you! Join us now to meet single men and women worldwide.
          </p>
        </div>

        <div className="flex-1 relative">
          <img
            src="/images/couple.png" 
            alt="happy couple"
            className="w-full max-w-md mx-auto md:max-w-none"
          />
          <img
            src="/images/heart1.png"
            className="absolute top-0 left-0 w-10 h-10"
            alt="heart"
          />
          <img
            src="/images/heart2.png"
            className="absolute bottom-4 right-8 w-10 h-10"
            alt="heart"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
