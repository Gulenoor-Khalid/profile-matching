
import React from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowDown, ArrowUp, Linkedin } from "lucide-react";
import { toast } from "sonner";
import HeroSection from "@/components/HeroSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import WhyEntryPathSection from "@/components/WhyEntryPathSection";
import ForStudentsEmployersSection from "@/components/ForStudentsEmployersSection";
import LeadCaptureSection from "@/components/LeadCaptureSection";
import FooterSection from "@/components/FooterSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-green-50">
      <HeroSection />
      <HowItWorksSection />
      <WhyEntryPathSection />
      <ForStudentsEmployersSection />
      <LeadCaptureSection />
      <FooterSection />
    </div>
  );
};

export default Index;
