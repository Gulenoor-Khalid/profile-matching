
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Mail, Building } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

interface EmployerSignUpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const EmployerSignUpModal = ({ isOpen, onClose }: EmployerSignUpModalProps) => {
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [fieldHiring, setFieldHiring] = useState("");
  const [customField, setCustomField] = useState("");
  const [hiringNeeds, setHiringNeeds] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !company) {
      toast.error("Please fill in all required fields");
      return;
    }

    // If "other" is selected but no custom field is provided
    if (fieldHiring === "other" && !customField.trim()) {
      toast.error("Please specify the field you're hiring for");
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
      // Use custom field if "other" is selected, otherwise use the selected field
      const finalFieldHiring = fieldHiring === "other" ? customField : fieldHiring;

      console.log("Submitting employer signup:", { company, email, fieldHiring: finalFieldHiring, hiringNeeds });

      // Insert into database
      const { data, error } = await supabase
        .from('employer_signups')
        .insert([
          {
            company: company,
            email: email,
            field_hiring: finalFieldHiring || null,
            hiring_needs: hiringNeeds || null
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

      toast.success("Welcome to entryPath Careers! We'll connect you with top talent soon.");
      onClose();
      
      // Reset form
      setEmail("");
      setCompany("");
      setFieldHiring("");
      setCustomField("");
      setHiringNeeds("");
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
          <DialogTitle className="flex items-center gap-2 text-2xl font-bold text-green-600">
            <Building className="w-6 h-6" />
            Connect with Top Talent
          </DialogTitle>
        </DialogHeader>
        
        <div className="text-center mb-6">
          <p className="text-gray-600 text-lg">
            Sign up to get connected with the best talent for your positions
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Our AI will match you with qualified candidates instantly
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="company-name" className="text-sm font-medium text-gray-700">
              Company Name *
            </Label>
            <div className="relative mt-1">
              <Building className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              <Input
                id="company-name"
                type="text"
                placeholder="Enter your company name"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="pl-10"
                required
                disabled={isSubmitting}
              />
            </div>
          </div>

          <div>
            <Label htmlFor="employer-email" className="text-sm font-medium text-gray-700">
              Work Email *
            </Label>
            <div className="relative mt-1">
              <Mail className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              <Input
                id="employer-email"
                type="email"
                placeholder="your.email@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10"
                required
                disabled={isSubmitting}
              />
            </div>
          </div>

          <div>
            <Label htmlFor="field-hiring" className="text-sm font-medium text-gray-700">
              Field Hiring
            </Label>
            <Select value={fieldHiring} onValueChange={setFieldHiring} disabled={isSubmitting}>
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="What field are you hiring for?" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="tech">Technology</SelectItem>
                <SelectItem value="finance">Finance</SelectItem>
                <SelectItem value="healthcare">Healthcare</SelectItem>
                <SelectItem value="marketing">Marketing</SelectItem>
                <SelectItem value="sales">Sales</SelectItem>
                <SelectItem value="consulting">Consulting</SelectItem>
                <SelectItem value="retail">Retail</SelectItem>
                <SelectItem value="manufacturing">Manufacturing</SelectItem>
                <SelectItem value="education">Education</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
            
            {/* Conditional input for custom field when "Other" is selected */}
            {fieldHiring === "other" && (
              <div className="mt-2">
                <Input
                  type="text"
                  placeholder="Please specify the field"
                  value={customField}
                  onChange={(e) => setCustomField(e.target.value)}
                  disabled={isSubmitting}
                  className="w-full"
                />
              </div>
            )}
          </div>

          <div>
            <Label htmlFor="hiring-needs" className="text-sm font-medium text-gray-700">
              Current Hiring Needs
            </Label>
            <Select value={hiringNeeds} onValueChange={setHiringNeeds} disabled={isSubmitting}>
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="What roles are you hiring for?" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="entry-level">Entry Level Positions</SelectItem>
                <SelectItem value="internships">Internships</SelectItem>
                <SelectItem value="new-grad">New Graduate Programs</SelectItem>
                <SelectItem value="junior">Junior Level Roles</SelectItem>
                <SelectItem value="multiple">Multiple Role Types</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button 
            type="submit" 
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 text-lg font-semibold mt-6"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Connecting...' : 'Start Finding Top Talent'}
          </Button>
        </form>

        <p className="text-xs text-gray-500 text-center mt-4">
          By signing up, you agree to receive candidate matches and updates from entryPath Careers
        </p>
      </DialogContent>
    </Dialog>
  );
};

export default EmployerSignUpModal;
