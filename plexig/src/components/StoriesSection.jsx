import React from 'react';

const StoriesSection = () => {
  const stories = [
    {
      title: 'Image Post Formate',
      image: '/images/story1.png',
      text: 'Lorem ipsum dolor sit amet consectetur. Volutpat nam lectus in amet nisi morbi gravida fames...',
    },
    {
      title: 'Couple Of Month',
      image: '/images/story2.png',
      text: 'Lorem ipsum dolor sit amet consectetur. Volutpat nam lectus in amet nisi morbi gravida fames...',
    },
    {
      title: 'Media For Blog Article',
      image: '/images/story3.png',
      text: 'Lorem ipsum dolor sit amet consectetur. Volutpat nam lectus in amet nisi morbi gravida fames...',
    },
  ];

  return (
    <section className="py-20 px-4 max-w-[1440px] mx-auto">
\      <div className="text-center mb-12">
        <h4 className="text-[#b97b95] text-lg font-semibold">Love in Faith Success Stories</h4>
        <h2 className="text-3xl md:text-4xl font-bold text-[#0e1b4d] mt-2">Stories From The Hearts</h2>
        <div className="flex justify-center mt-2">
          <div className="w-16 h-[2px] bg-[#c45d67] mr-1 mt-2"></div>
          <span className="text-[#c45d67] text-xl">💗</span>
          <div className="w-16 h-[2px] bg-[#c45d67] ml-1 mt-2"></div>
        </div>
      </div>

\      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4 md:px-8">
        {stories.map((story, idx) => (
          <div key={idx} className="bg-[#fef4f7] rounded-xl shadow-md p-4 text-[#0e1b4d]">
            <img
              src={story.image}
              alt={story.title}
              className="rounded-lg w-full h-60 object-cover mb-4"
            />
            <h3 className="font-bold text-lg mb-2">{story.title}</h3>
            <p className="text-sm mb-4">{story.text}</p>
            <button className="bg-[#c45d67] text-white text-sm px-4 py-2 rounded-md hover:bg-[#b34c5d] transition">
              Read More
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StoriesSection;
