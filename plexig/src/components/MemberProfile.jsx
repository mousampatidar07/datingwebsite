import React from 'react';
import { HiOutlineMapPin } from 'react-icons/hi2';

const MemberProfile = ({ member, onBack }) => {
  if (!member) return null;

  return (
    <section className="bg-[#fdf3f5] text-[#0e1b4d] py-10 px-4 max-w-[1440px] mx-auto">
      <div className="text-center mb-10">
        <p className="text-sm">Home - {member.name}</p>
        <h2 className="text-3xl font-bold mt-1">Member Single Profile</h2>
        <div className="flex justify-center mt-2">
          <div className="w-16 h-[2px] bg-[#c45d67] mr-1 mt-2"></div>
          <span className="text-[#c45d67] text-xl">💗</span>
          <div className="w-16 h-[2px] bg-[#c45d67] ml-1 mt-2"></div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mb-12 items-center">
        <div className="col-span-1 flex justify-center">
          <img
            src={member.image}
            alt={member.name}
            className="rounded-xl shadow-lg w-full max-w-xs"
          />
        </div>
        <div className="col-span-2">
          <h3 className="text-2xl font-bold">{member.name}</h3>
          <p className="text-[#c45d67] mt-1">Active 2 Minutes Ago</p>
          <p className="flex items-center text-sm mt-1 gap-1">
            <HiOutlineMapPin /> {member.city}, {member.country}
          </p>

          <div className="mt-6 flex flex-col md:flex-row justify-between items-center">
            <div className="flex gap-8 text-center">
              <div>
                <h4 className="text-2xl font-bold">121</h4>
                <p className="text-sm text-[#c45d67]">Followers</p>
              </div>
              <div>
                <h4 className="text-2xl font-bold">133</h4>
                <p className="text-sm text-[#c45d67]">Following</p>
              </div>
            </div>

            <div className="mt-6 md:mt-0">
              <div className="flex gap-4 text-sm font-semibold bg-white shadow-md rounded-md px-6 py-2">
                <span className="text-[#c45d67] border-b-2 border-[#c45d67] pb-1 cursor-pointer">Information</span>
                <span className="text-gray-500 cursor-pointer">Activity</span>
                <span className="text-gray-500 cursor-pointer">Friends</span>
                <span className="text-gray-500 cursor-pointer">Posts</span>
                <span className="text-gray-500 cursor-pointer">Media</span>
                <span className="text-gray-500 cursor-pointer">More</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-10">
        <div className="md:col-span-2 bg-white border border-[#c45d67] rounded-md p-6">
          <h4 className="text-lg font-bold mb-4">Basic Information</h4>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div><strong>Name</strong><p>{member.name}</p></div>
            <div><strong>Gender</strong><p>{member.gender}</p></div>
            <div><strong>Between Age</strong><p>{member.age}</p></div>
            <div><strong>Education</strong><p>{member.education}</p></div>
            <div><strong>Marital Status</strong><p>{member.status}</p></div>
            <div><strong>Date of Birth</strong><p>{member.dob}</p></div>
            <div><strong>Work As</strong><p>{member.job}</p></div>
            <div><strong>City</strong><p>{member.city}, {member.country}</p></div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-md shadow">
          <h4 className="text-lg font-bold mb-2">Filter search Member</h4>
          <p className="text-sm text-gray-600 mb-4">Serious Dating With LovelyMeet Your Perfect Match is Just a Click Away.</p>
          <div className="flex flex-col gap-3 text-sm">
            <select className="border px-3 py-2 rounded">I am a</select>
            <select className="border px-3 py-2 rounded">Looking For</select>
            <div className="flex gap-2">
              <select className="border px-3 py-2 rounded w-full">18</select>
              <select className="border px-3 py-2 rounded w-full">36</select>
            </div>
            <select className="border px-3 py-2 rounded">Choose Your Country</select>
            <select className="border px-3 py-2 rounded">Choose Your Interests</select>
            <button className="bg-[#c45d67] text-white py-2 rounded hover:bg-[#a34755] mt-2">Find Your Partner</button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-md p-6">
        <h4 className="text-lg font-bold mb-4">Myself Summary</h4>
        <p className="text-sm text-gray-700 leading-relaxed">
          Lorem ipsum dolor sit amet consectetur. Semper varius gravida gravida interdum faucibus. Posuere consectetur cras enim odio. Sit lacus id sed adipiscing et est molestie. Quis nisi pulvinar metus ac ipsum aenean magna pharetra sem.
        </p>
      </div>

      <div className="text-center mt-10">
        <button
          onClick={onBack}
          className="bg-gray-200 px-6 py-2 rounded-md text-sm text-[#0e1b4d] hover:bg-gray-300"
        >
          ⬅ Back to Members
        </button>
      </div>
    </section>
  );
};

export default MemberProfile;
