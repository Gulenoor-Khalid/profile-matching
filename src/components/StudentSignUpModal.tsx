
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Mail, User, GraduationCap } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

interface StudentSignUpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const StudentSignUpModal = ({ isOpen, onClose }: StudentSignUpModalProps) => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [educationLevel, setEducationLevel] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !name) {
      toast.error("Please fill in all required fields");
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    setIsSubmitting(true);

    try {
      console.log("Submitting student signup:", { name, email, educationLevel });

      // Insert into database
      const { data, error } = await supabase
        .from('student_signups')
        .insert([
          {
            name: name,
            email: email,
            education_level: educationLevel || null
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

      toast.success("Welcome aboard! You'll receive relevant job opportunities in your inbox soon.");
      onClose();
      
      // Reset form
      setEmail("");
      setName("");
      setEducationLevel("");
    } catch (error) {
      console.error('Error submitting form:', error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl font-bold text-blue-600">
            <GraduationCap className="w-6 h-6" />
            Sign Up for Job Alerts
          </DialogTitle>
        </DialogHeader>
        
        <div className="text-center mb-6">
          <p className="text-gray-600 text-lg">
            Get relevant job opportunities emailed directly to you
          </p>
          <p className="text-sm text-gray-500 mt-2">
            We'll match you with positions that fit your skills and career goals
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="student-name" className="text-sm font-medium text-gray-700">
              Full Name *
            </Label>
            <div className="relative mt-1">
              <User className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              <Input
                id="student-name"
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="pl-10"
                required
                disabled={isSubmitting}
              />
            </div>
          </div>

          <div>
            <Label htmlFor="student-email" className="text-sm font-medium text-gray-700">
              Email Address *
            </Label>
            <div className="relative mt-1">
              <Mail className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              <Input
                id="student-email"
                type="email"
                placeholder="your.email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10"
                required
                disabled={isSubmitting}
              />
            </div>
          </div>

          <div>
            <Label htmlFor="education-level" className="text-sm font-medium text-gray-700">
              Education Level
            </Label>
            <Select value={educationLevel} onValueChange={setEducationLevel} disabled={isSubmitting}>
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Select your education level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="high-school">High School</SelectItem>
                <SelectItem value="undergraduate">Undergraduate</SelectItem>
                <SelectItem value="graduate">Graduate</SelectItem>
                <SelectItem value="phd">PhD</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button 
            type="submit" 
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 text-lg font-semibold mt-6"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Signing Up...' : 'Start Receiving Job Alerts'}
          </Button>
        </form>

        <p className="text-xs text-gray-500 text-center mt-4">
          By signing up, you agree to receive job alerts and updates from entryPath Careers
        </p>
      </DialogContent>
    </Dialog>
  );
};

export default StudentSignUpModal;
