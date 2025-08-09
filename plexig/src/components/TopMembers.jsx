import React from 'react';

const members = [
  { name: 'Angel Hopkins', country: 'Canada', age: 32, img: '/images/members/m1.png' },
  { name: 'Angel Hopkins', country: 'Canada', age: 32, img: '/images/members/m2.png' },
  { name: 'Angel Hopkins', country: 'Canada', age: 32, img: '/images/members/m3.png' },
  { name: 'Tesz Elceking', country: 'Canada', age: 32, img: '/images/members/m4.png' },
  { name: 'Gyan-Baffour', country: 'Canada', age: 32, img: '/images/members/m5.png' },
  { name: 'Andrea Guido', country: 'Canada', age: 32, img: '/images/members/m1.png' },
  { name: 'Gyan-Baffour', country: 'Canada', age: 32, img: '/images/members/m2.png' },
];

const TopMembers = () => {
  return (
    <section className="bg-[#fdf3f5] py-16 px-4 text-center max-w-[1440px] mx-auto">
      
      <div className="mb-12">
        <h4 className="text-lg text-[#0e1b4d] font-semibold">Top Members</h4>
        <h2 className="text-3xl md:text-4xl font-bold text-[#0e1b4d] mt-2">Soulsync Top Members</h2>
        <div className="flex justify-center mt-2">
          <div className="w-16 h-[2px] bg-[#c45d67] mr-1 mt-2"></div>
          <span className="text-[#c45d67] text-xl">💗</span>
          <div className="w-16 h-[2px] bg-[#c45d67] ml-1 mt-2"></div>
        </div>
      </div>

      
      <div className="overflow-x-auto scrollbar-hide">
        <div className="flex gap-4 px-4 md:px-10">
          {members.map((member, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md hover:shadow-lg w-[220px] flex-shrink-0"
            >
              <img
                src={member.img}
                alt={member.name}
                className="rounded-t-lg h-[300px] object-cover w-full"
              />
              <div className="py-2">
                <h3 className="text-md font-bold text-[#0e1b4d]">{member.name}</h3>
                <p className="text-sm text-[#0e1b4d]">
                  {member.country} · {member.age}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center mt-8 gap-4 text-xl text-[#c45d67]">
        <span>🤍</span>
        <span className="scale-125">💗</span>
        <span>🤍</span>
      </div>
    </section>
  );
};

export default TopMembers;
