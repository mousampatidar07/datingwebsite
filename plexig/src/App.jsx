import React from 'react'
import  { useState } from 'react';

import Header from './components/Header'
import Hero from './components/Hero';
import StepsSection from './components/StepsSection';
import TopMembers from './components/TopMembers';
import Testimonials from './components/Testimonials';
import WhyChoose from './components/WhyChoose';
import StoriesSection from './components/StoriesSection';
import AppDownloadSection from './components/AppDownloadSection';
import Footer from './components/Foote';
import Features from './components/Features';
import MemberProfile from './components/MemberProfile';
import Login from './components/Login';
import Register from './components/Register';


const App = () => {
  const [section, setSection] = useState('home','features');
   const [selectedMember, setSelectedMember] = useState(null);


     const handleMemberClick = (member) => {
    setSelectedMember(member);
    setSection('profile');
  };


  return (
    <div  >
     <Header onNavigate={setSection} />
           {section === 'register' && <Register />}
     {section === 'login' && <Login />}
      {section === 'features' && ( <Features onMemberClick={handleMemberClick} />)}
         {section === 'profile' && ( 
        <MemberProfile member={selectedMember} onBack={() => setSection('features')} />
      )}
      <Hero/>
      <StepsSection/>
      <TopMembers/>
      <Testimonials/>
      <WhyChoose/>
      <StoriesSection/>
      <AppDownloadSection/>
      <Footer/>
      </div>
  )
}

export default App