
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import StudentSignUpModal from "./StudentSignUpModal";
import EmployerSignUpModal from "./EmployerSignUpModal";

const HeroSection = () => {
  const [showStudentModal, setShowStudentModal] = useState(false);
  const [showEmployerModal, setShowEmployerModal] = useState(false);

  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/lovable-uploads/754c7451-51f8-4f76-abb9-d0452b201218.png')`,
            backgroundPosition: 'center 30%'
          }}
        ></div>
        
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black/40"></div>
        
        <div className="relative max-w-6xl mx-auto text-center animate-fade-in z-10">
          <div className="mb-8">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight drop-shadow-lg">
              entry<span className="text-blue-400">Path</span> <span className="text-green-400">Careers</span>
            </h1>
            <p className="text-xl sm:text-2xl text-blue-300 font-medium mb-4 drop-shadow-md">
              The AI Talent Bridge Between Students and Employers
            </p>
            <p className="text-lg sm:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed drop-shadow-md">
              Say goodbye to endless job applications. entryPath Careers uses AI to match students with employers—faster and smarter.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Button 
              size="lg" 
              onClick={() => setShowStudentModal(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              I'm a Student
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              onClick={() => setShowEmployerModal(true)}
              className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-6 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 bg-white/10 backdrop-blur-sm"
            >
              I'm an Employer
            </Button>
          </div>
          
          <div className="animate-bounce">
            <ArrowDown className="w-8 h-8 text-white/70 mx-auto" />
          </div>
        </div>
      </section>

      <StudentSignUpModal 
        isOpen={showStudentModal} 
        onClose={() => setShowStudentModal(false)} 
      />
      
      <EmployerSignUpModal 
        isOpen={showEmployerModal} 
        onClose={() => setShowEmployerModal(false)} 
      />
    </>
  );
};

export default HeroSection;
