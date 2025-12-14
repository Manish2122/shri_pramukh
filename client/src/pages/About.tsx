import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Factory, Users, Target, Award, CheckCircle2 } from "lucide-react";
import factoryImg from "@assets/generated_images/modern_manufacturing_factory_interior.png";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function About() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />

      {/* Header */}
      <div className="bg-primary pt-32 pb-16 text-center text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-display font-bold uppercase tracking-wider mb-4">About Company</h1>
          <p className="text-gray-400 max-w-xl mx-auto">The story behind Shri Pramukh Hardware.</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-24">
          <div>
             <SectionHeading 
                subtitle="Our History" 
                title="25 Years of Excellence" 
                alignment="left"
              />
              <div className="prose prose-lg text-gray-600">
                <p>
                  Founded in 1995, Shri Pramukh Hardware began as a small workshop in Jamnagar with a vision to produce high-quality brass components. Over the decades, we have evolved into a full-scale manufacturing unit specializing in high-tensile fasteners for global markets.
                </p>
                <p>
                  Our journey has been defined by a relentless pursuit of quality. We realized early on that in the world of hardware, precision is not just a requirement, it's the only metric that matters. Today, our facility is equipped with state-of-the-art cold forging headers, thread rolling machines, and optical sorting equipment.
                </p>
                <p>
                  We are proud to be a trusted partner for major automotive, construction, and heavy engineering companies across India and abroad.
                </p>
              </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-accent translate-x-4 translate-y-4 rounded-sm"></div>
            <img src={factoryImg} alt="Factory" className="relative w-full rounded-sm shadow-xl" />
          </div>
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {[
            { icon: Target, title: "Our Mission", desc: "To provide world-class fastening solutions that ensure safety and durability in every application we serve." },
            { icon: Users, title: "Our Vision", desc: "To be recognized globally as a leader in precision hardware manufacturing through innovation and sustainable practices." },
            { icon: Award, title: "Our Values", desc: "Integrity in business, Precision in manufacturing, and Commitment to customer satisfaction." }
          ].map((val, i) => (
            <div key={i} className="bg-gray-50 p-8 text-center hover:bg-white hover:shadow-lg transition-all border border-gray-100">
              <div className="w-16 h-16 bg-white border border-gray-200 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm text-accent">
                <val.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-display font-bold text-primary mb-3 uppercase">{val.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{val.desc}</p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="bg-primary text-white rounded-sm p-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
             {[
               { num: "25+", label: "Years Exp." },
               { num: "2000+", label: "Products" },
               { num: "15+", label: "Countries" },
               { num: "500+", label: "Clients" },
             ].map((stat, i) => (
               <div key={i}>
                 <div className="text-4xl md:text-5xl font-display font-bold text-accent mb-2">{stat.num}</div>
                 <div className="text-sm uppercase tracking-widest text-gray-400">{stat.label}</div>
               </div>
             ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
