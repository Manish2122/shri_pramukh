import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useForm } from "react-hook-form";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";

export default function Contact() {
  const { register, handleSubmit, reset } = useForm();
  const { toast } = useToast();

  const onSubmit = (data: any) => {
    console.log(data);
    toast({
      title: "Message Sent",
      description: "We have received your enquiry. Our team will contact you shortly.",
    });
    reset();
  };

  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />

      <div className="bg-primary pt-32 pb-16 text-center text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-display font-bold uppercase tracking-wider mb-4">Contact Us</h1>
          <p className="text-gray-400 max-w-xl mx-auto">Get in touch for quotes, bulk orders, or technical support.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div>
            <SectionHeading 
              subtitle="Get In Touch" 
              title="Visit Our Office" 
              alignment="left"
            />
            
            <div className="space-y-8 mt-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gray-50 flex items-center justify-center rounded-sm shrink-0 text-accent">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-primary text-lg mb-1">Factory Address</h4>
                  <p className="text-gray-600">
                    Plot No. 123, GIDC Industrial Estate,<br />
                    Phase 2, Jamnagar - 361004,<br />
                    Gujarat, India.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gray-50 flex items-center justify-center rounded-sm shrink-0 text-accent">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-primary text-lg mb-1">Phone</h4>
                  <p className="text-gray-600">+91 98765 43210 (Sales)</p>
                  <p className="text-gray-600">+91 98765 43211 (Office)</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gray-50 flex items-center justify-center rounded-sm shrink-0 text-accent">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-primary text-lg mb-1">Email</h4>
                  <p className="text-gray-600">info@shripramukh.com</p>
                  <p className="text-gray-600">sales@shripramukh.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gray-50 flex items-center justify-center rounded-sm shrink-0 text-accent">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-primary text-lg mb-1">Working Hours</h4>
                  <p className="text-gray-600">Mon - Sat: 9:00 AM - 6:00 PM</p>
                  <p className="text-gray-600">Sunday: Closed</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-gray-50 p-8 rounded-sm shadow-sm border border-gray-100">
             <h3 className="text-2xl font-display font-bold text-primary mb-6">Send us a Message</h3>
             <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Full Name</label>
                    <Input {...register("name")} placeholder="Your Name" className="bg-white border-gray-200 focus:border-accent rounded-sm h-12" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Phone Number</label>
                    <Input {...register("phone")} placeholder="+91..." className="bg-white border-gray-200 focus:border-accent rounded-sm h-12" required />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Email Address</label>
                  <Input {...register("email")} type="email" placeholder="you@company.com" className="bg-white border-gray-200 focus:border-accent rounded-sm h-12" required />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Message / Requirements</label>
                  <Textarea {...register("message")} placeholder="Tell us about your requirements..." className="bg-white border-gray-200 focus:border-accent rounded-sm min-h-[150px]" required />
                </div>

                <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-white h-12 rounded-sm uppercase font-bold tracking-wider">
                  Send Message
                </Button>
             </form>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
