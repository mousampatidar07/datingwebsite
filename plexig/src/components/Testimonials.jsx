import React from 'react';

const Testimonials = () => {
  return (
    <section className="bg-white py-16 px-4 max-w-[1440px] mx-auto">
\      <div className="text-center mb-12">
        <h4 className="text-[#c45d67] text-lg font-semibold">Testimonials</h4>
        <h2 className="text-3xl md:text-4xl font-bold text-[#0e1b4d] mt-2">
          Listen What are saying Our Customers
        </h2>
        <div className="flex justify-center mt-2">
          <div className="w-16 h-[2px] bg-[#c45d67] mr-1 mt-2"></div>
          <span className="text-[#c45d67] text-xl">💗</span>
          <div className="w-16 h-[2px] bg-[#c45d67] ml-1 mt-2"></div>
        </div>
      </div>

\      <div className="flex flex-col md:flex-row items-center justify-between gap-10 px-4 md:px-12">
\        <div className="flex-1 text-left">
          <span className="text-6xl text-[#c45d67]">“</span>
          <h3 className="text-xl font-bold text-[#0e1b4d] mb-1">Pooja Suryanvasnshi <span className="text-[#c45d67] text-sm font-medium">{"{Designer}"}</span></h3>
          <p className="text-[#0e1b4d] text-sm leading-relaxed">
            Lorem ipsum dolor sit amet consectetur. Cras morbi vitae purus praesent praesent est morbi.
            Amet quam integer fringilla elit molestie. Eget nibh adipiscing sit nulla at nunc fames gravida.
            Id elit libero viverra cras phasellus nulla a vel enim. Lorem ipsum dolor sit amet consectetur.
            Cras morbi vitae purus praesent praesent est morbi. Amet quam integer fringilla elit molestie.
            Eget nibh adipiscing sit nulla at nunc fames gravida. Id elit libero viverra cras phasellus nulla a vel enim.
          </p>
        </div>

\        <div className="flex-1">
          <img
            src="/images/members/m3.png"
            alt="Pooja Suryanvasnshi"
            className="rounded-xl w-full max-w-[350px] shadow-lg mx-auto"
          />
        </div>
      </div>

\      <div className="flex justify-center mt-10 gap-4 text-xl text-[#c45d67]">
        <span className="scale-125">💗</span>
        <span>🤍</span>
        <span>🤍</span>
      </div>
    </section>
  );
};

export default Testimonials;
