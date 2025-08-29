
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

const LeadCaptureSection = () => {
  const [activeTab, setActiveTab] = useState("students");
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Student form state
  const [studentData, setStudentData] = useState({
    name: "",
    email: "",
    educationLevel: "",
    industry: ""
  });

  // Employer form state
  const [employerData, setEmployerData] = useState({
    name: "",
    company: "",
    email: "",
    roleNeeds: ""
  });

  const handleStudentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!studentData.name || !studentData.email) {
      toast.error("Please fill in all required fields");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(studentData.email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    setIsSubmitting(true);

    try {
      console.log("Submitting student lead capture:", studentData);

      const { data, error } = await supabase
        .from('student_signups')
        .insert([
          {
            name: studentData.name,
            email: studentData.email,
            education_level: studentData.educationLevel || null
          }
        ])
        .select();

      if (error) {
        console.error('Database error:', error);
        throw error;
      }

      console.log("Database insert successful:", data);

      // Send notification (optional - don't fail if this doesn't work)
      try {
        const { error: functionError } = await supabase.functions.invoke('notify-signup', {
          body: {
            type: 'student',
            data: data[0]
          }
        });

        if (functionError) {
          console.warn('Notification function error (non-critical):', functionError);
        }
      } catch (notificationError) {
        console.warn('Notification failed (non-critical):', notificationError);
      }

      toast.success("Thank you for joining our early access beta! We'll be in touch soon.");
      setStudentData({ name: "", email: "", educationLevel: "", industry: "" });
    } catch (error) {
      console.error('Error submitting form:', error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEmployerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!employerData.name || !employerData.company || !employerData.email) {
      toast.error("Please fill in all required fields");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(employerData.email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    setIsSubmitting(true);

    try {
      console.log("Submitting employer lead capture:", employerData);

      const { data, error } = await supabase
        .from('employer_signups')
        .insert([
          {
            company: employerData.company,
            email: employerData.email,
            hiring_needs: employerData.roleNeeds || null
          }
        ])
        .select();

      if (error) {
        console.error('Database error:', error);
        throw error;
      }

      console.log("Database insert successful:", data);

      // Send notification (optional - don't fail if this doesn't work)
      try {
        const { error: functionError } = await supabase.functions.invoke('notify-signup', {
          body: {
            type: 'employer',
            data: data[0]
          }
        });

        if (functionError) {
          console.warn('Notification function error (non-critical):', functionError);
        }
      } catch (notificationError) {
        console.warn('Notification failed (non-critical):', notificationError);
      }

      toast.success("Thank you for joining our partner program! We'll be in touch soon.");
      setEmployerData({ name: "", company: "", email: "", roleNeeds: "" });
    } catch (error) {
      console.error('Error submitting form:', error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-amber-100 to-orange-100">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Join Our Early Access Beta
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Be among the first to experience the future of career matching
          </p>
        </div>
        
        <Card className="shadow-2xl border-0 bg-white/90 backdrop-blur-sm">
          <CardContent className="p-8">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-8">
                <TabsTrigger value="students" className="text-lg py-3">Students</TabsTrigger>
                <TabsTrigger value="employers" className="text-lg py-3">Employers</TabsTrigger>
              </TabsList>
              
              <TabsContent value="students">
                <form onSubmit={handleStudentSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="student-name" className="text-sm font-medium text-gray-700">Full Name *</Label>
                      <Input 
                        id="student-name" 
                        placeholder="Enter your full name" 
                        className="mt-1"
                        value={studentData.name}
                        onChange={(e) => setStudentData(prev => ({ ...prev, name: e.target.value }))}
                        required
                        disabled={isSubmitting}
                      />
                    </div>
                    <div>
                      <Label htmlFor="student-email" className="text-sm font-medium text-gray-700">Email Address *</Label>
                      <Input 
                        id="student-email" 
                        type="email" 
                        placeholder="your.email@example.com" 
                        className="mt-1"
                        value={studentData.email}
                        onChange={(e) => setStudentData(prev => ({ ...prev, email: e.target.value }))}
                        required
                        disabled={isSubmitting}
                      />
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="education-level" className="text-sm font-medium text-gray-700">Education Level</Label>
                      <Select 
                        value={studentData.educationLevel} 
                        onValueChange={(value) => setStudentData(prev => ({ ...prev, educationLevel: value }))}
                        disabled={isSubmitting}
                      >
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select your level" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="high-school">High School</SelectItem>
                          <SelectItem value="undergraduate">Undergraduate</SelectItem>
                          <SelectItem value="graduate">Graduate</SelectItem>
                          <SelectItem value="phd">PhD</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="industry" className="text-sm font-medium text-gray-700">Preferred Industry</Label>
                      <Select 
                        value={studentData.industry} 
                        onValueChange={(value) => setStudentData(prev => ({ ...prev, industry: value }))}
                        disabled={isSubmitting}
                      >
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select industry" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="technology">Technology</SelectItem>
                          <SelectItem value="finance">Finance</SelectItem>
                          <SelectItem value="healthcare">Healthcare</SelectItem>
                          <SelectItem value="consulting">Consulting</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full bg-orange-600 hover:bg-orange-700 text-white py-3 text-lg font-semibold rounded-xl"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Joining...' : 'Join Early Access'}
                  </Button>
                </form>
              </TabsContent>
              
              <TabsContent value="employers">
                <form onSubmit={handleEmployerSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="employer-name" className="text-sm font-medium text-gray-700">Full Name *</Label>
                      <Input 
                        id="employer-name" 
                        placeholder="Enter your full name" 
                        className="mt-1"
                        value={employerData.name}
                        onChange={(e) => setEmployerData(prev => ({ ...prev, name: e.target.value }))}
                        required
                        disabled={isSubmitting}
                      />
                    </div>
                    <div>
                      <Label htmlFor="company" className="text-sm font-medium text-gray-700">Company Name *</Label>
                      <Input 
                        id="company" 
                        placeholder="Enter company name" 
                        className="mt-1"
                        value={employerData.company}
                        onChange={(e) => setEmployerData(prev => ({ ...prev, company: e.target.value }))}
                        required
                        disabled={isSubmitting}
                      />
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="employer-email" className="text-sm font-medium text-gray-700">Email Address *</Label>
                      <Input 
                        id="employer-email" 
                        type="email" 
                        placeholder="your.email@company.com" 
                        className="mt-1"
                        value={employerData.email}
                        onChange={(e) => setEmployerData(prev => ({ ...prev, email: e.target.value }))}
                        required
                        disabled={isSubmitting}
                      />
                    </div>
                    <div>
                      <Label htmlFor="role-needs" className="text-sm font-medium text-gray-700">Hiring Needs</Label>
                      <Select 
                        value={employerData.roleNeeds} 
                        onValueChange={(value) => setEmployerData(prev => ({ ...prev, roleNeeds: value }))}
                        disabled={isSubmitting}
                      >
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select role type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="entry-level">Entry Level</SelectItem>
                          <SelectItem value="internships">Internships</SelectItem>
                          <SelectItem value="new-grad">New Graduate</SelectItem>
                          <SelectItem value="junior">Junior Roles</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full bg-orange-600 hover:bg-orange-700 text-white py-3 text-lg font-semibold rounded-xl"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Joining...' : 'Join Partner Program'}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default LeadCaptureSection;
