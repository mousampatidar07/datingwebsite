import React from 'react';

const steps = [
  {
    title: "Create A Profile",
    img: "/images/profile.png",
    desc: "Learn from them and try to make it to this bored. this will for sure boost you visibility and increase your chances to find you loved one.",
  },
  {
    title: "Find Matches",
    img: "/images/match.png",
    desc: "Learn from them and try to make it to this bored. this will for sure boost you visibility and increase your chances to find you loved one.",
  },
  {
    title: "Start Dating",
    img: "/images/dating.png",
    desc: "Learn from them and try to make it to this bored. this will for sure boost you visibility and increase your chances to find you loved one.",
  },
];

const StepsSection = () => {
  return (
    <section className="bg-white py-20 px-6 max-w-[1440px] mx-auto text-center">
\      <div className="mb-12">
        <h4 className="text-[#c45d67] text-lg font-semibold">How Does It Work</h4>
        <h2 className="text-3xl md:text-4xl font-bold text-[#0e1b4d] mt-2">
          Step to Find Your Soul Mate
        </h2>
        <div className="flex justify-center mt-2">
          <div className="w-16 h-[2px] bg-[#c45d67] mr-1 mt-2"></div>
          <span className="text-[#c45d67] text-xl">❤️</span>
          <div className="w-16 h-[2px] bg-[#c45d67] ml-1 mt-2"></div>
        </div>
      </div>

\      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {steps.map((step, index) => (
          <div
            key={index}
            className="bg-white p-6 border rounded-lg shadow-md hover:shadow-lg transition duration-300"
          >
            <div className="flex justify-center mb-4">
              <img
                src={step.img}
                alt={step.title}
                className="w-32 h-32 object-contain rounded-full"
              />
            </div>
            <h3 className="text-xl font-bold text-[#0e1b4d] mb-2">{step.title}</h3>
            <p className="text-[#0e1b4d] text-sm">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StepsSection;
    