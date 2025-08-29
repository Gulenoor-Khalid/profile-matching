
import React from 'react';
import { Card, CardContent } from "@/components/ui/card";

const WhyEntryPathSection = () => {
  const features = [
    {
      icon: "🎯",
      title: "Precision AI Matching",
      description: "Advanced algorithms ensure perfect fit between student skills and employer needs."
    },
    {
      icon: "🧑‍🎓",
      title: "Career Coaching",
      description: "Professional tools and guidance to help students build compelling profiles."
    },
    {
      icon: "💼",
      title: "Vetted Talent Pools",
      description: "Pre-qualified candidates save employers time and improve hiring quality."
    },
    {
      icon: "⚡",
      title: "Instant Notifications",
      description: "Real-time alerts when perfect matches are found for immediate action."
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-green-50 to-emerald-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Why entryPath Careers?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Powered by cutting-edge AI to revolutionize how students and employers connect
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 transform hover:scale-105 border-0 shadow-md bg-white/80 backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyEntryPathSection;
