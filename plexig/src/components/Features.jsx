import React from 'react';

const members = [
  {
    name: 'Angel Hopkins',
    country: 'Canada',
    age: 32,
    image: '/images/members/m1.png',
  },
  {
    name: 'Teszt Elecking',
    country: 'Canada',
    age: 32,
    image: '/images/members/m2.png',
  },
  {
    name: 'Gyan-Baffour',
    country: 'Canada',
    age: 32,
    image: '/images/members/m3.png',
  },
  {
    name: 'Andrea Guido',
    country: 'Canada',
    age: 32,
    image: '/images/members/m4.png',
  },
];

const Features = ({ onMemberClick }) => {
//   const onMemberClick= (member) => {
//     console.log('Clicked member:', member);
//     // You can add navigation, modals, or actions here later
//   };

  return (
    <section className="bg-white py-8 px-6 max-w-[1440px] mx-auto">
      {/* Title */}
      <div className="text-center mb-8">
        <p className="text-sm">Home-Members</p>
        <h2 className="text-3xl font-bold text-[#0e1b4d] mt-1">
          Soulsync dating <span className="block">Members</span>
        </h2>
        <div className="flex justify-center mt-2">
          <div className="w-16 h-[2px] bg-[#c45d67] mr-1 mt-2"></div>
          <span className="text-[#c45d67] text-xl">💗</span>
          <div className="w-16 h-[2px] bg-[#c45d67] ml-1 mt-2"></div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap justify-center gap-4 mb-6">
        <select className="border px-4 py-2 rounded text-sm">
          <option>Male</option>
          <option>Female</option>
        </select>
        <select className="border px-4 py-2 rounded text-sm">
          <option>18</option>
          <option>25</option>
        </select>
        <select className="border px-4 py-2 rounded text-sm">
          <option>India</option>
          <option>Canada</option>
        </select>
        <button className="bg-[#c45d67] text-white px-6 py-2 rounded hover:bg-[#a34755] text-sm">
          Search
        </button>
      </div>

      {/* Sorting Dropdown */}
      <div className="flex justify-end mb-4 pr-6">
        <select className="border px-3 py-2 rounded text-sm">
          <option>Last Active</option>
          <option>Newest</option>
        </select>
      </div>

      {/* Member Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {[...Array(4)].map((_, i) =>
          members.map((member, idx) => (
            <div
              key={i + '-' + idx}
              className="bg-white rounded-lg shadow-md overflow-hidden text-center p-3 cursor-pointer hover:shadow-lg transition"
              onClick={() => onMemberClick(member)} 
            >
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-48 object-cover rounded"
              />
              <h3 className="mt-2 text-md font-semibold text-[#0e1b4d]">{member.name}</h3>
              <p className="text-xs text-gray-600">
                {member.country} • {member.age}
              </p>
            </div>
          ))
        )}
      </div>

      {/* Pagination hearts */}
      <div className="flex justify-center mt-6 text-xl text-[#c45d67] gap-2">
        <span>💗</span>
        <span>🤍</span>
        <span>🤍</span>
      </div>
    </section>
  );
};

export default Features;
