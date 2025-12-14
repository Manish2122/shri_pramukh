import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Factory, ShieldCheck, Truck } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";

// Images (imported from assets)
import heroBg from "@assets/generated_images/industrial_hardware_hero_background.png";
import factoryImg from "@assets/generated_images/modern_manufacturing_factory_interior.png";
import nutImg from "@assets/generated_images/steel_hexagonal_nut_product_shot.png";
import boltImg from "@assets/generated_images/stainless_steel_bolt_product_shot.png";
import screwImg from "@assets/generated_images/metal_screws_product_shot.png";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroBg} 
            alt="Industrial Hardware" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/60 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-1 px-3 border border-accent/50 rounded-full bg-black/30 backdrop-blur-sm text-accent font-bold tracking-widest text-sm uppercase mb-6">
              ISO 9001:2015 Certified
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-white uppercase tracking-tight mb-6 leading-none drop-shadow-lg">
              Precision <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-400">Engineering</span>
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light leading-relaxed">
              Premium manufacturing of nuts, bolts, and screws. Delivering strength and reliability to global industries for over 25 years.
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-4">
              <Link href="/products">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-white min-w-[180px] h-14 rounded-none uppercase font-bold tracking-wider text-sm">
                  Explore Products
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary min-w-[180px] h-14 rounded-none uppercase font-bold tracking-wider text-sm">
                  Contact Us
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features / Why Choose Us */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 -mt-32 relative z-20">
            {[
              { 
                icon: ShieldCheck, 
                title: "Quality Assurance", 
                desc: "Rigorous testing and ISO certified manufacturing processes ensure zero-defect products." 
              },
              { 
                icon: Factory, 
                title: "Advanced Manufacturing", 
                desc: "State-of-the-art CNC machinery and automated production lines for high precision." 
              },
              { 
                icon: Truck, 
                title: "Global Logistics", 
                desc: "Efficient supply chain management ensuring timely delivery across the globe." 
              }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 shadow-xl border-b-4 border-accent hover:-translate-y-2 transition-transform duration-300"
              >
                <div className="w-16 h-16 bg-primary/5 rounded-full flex items-center justify-center mb-6">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-display font-bold text-primary mb-3 uppercase">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Brief */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img 
                src={factoryImg} 
                alt="Factory Interior" 
                className="w-full h-[500px] object-cover shadow-2xl rounded-sm grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="bg-primary p-8 -mt-20 ml-10 relative z-10 max-w-sm border-l-4 border-accent">
                <p className="text-white text-lg font-display font-bold italic">
                  "Building the world's infrastructure, one fastener at a time."
                </p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <SectionHeading 
                subtitle="Who We Are" 
                title="Leaders in Industrial Hardware" 
                alignment="left"
              />
              <p className="text-gray-600 mb-6 leading-relaxed">
                Shri Pramukh Hardware has been a cornerstone in the manufacturing industry, providing high-tensile fasteners that power heavy machinery, infrastructure projects, and automotive sectors.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Located in the industrial hub of Jamnagar, our facility spans 50,000 sq. ft. equipped with the latest cold forging technology. We specialize in custom solutions tailored to specific engineering requirements.
              </p>
              
              <ul className="space-y-4 mb-10">
                {["25+ Years of Experience", "Exporting to 15+ Countries", "2000+ Product Varieties"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent" />
                    <span className="font-medium text-primary">{item}</span>
                  </li>
                ))}
              </ul>

              <Link href="/about">
                <Button className="bg-primary text-white hover:bg-primary/90 rounded-none h-12 px-8 uppercase tracking-wider font-bold">
                  Read More About Us
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <SectionHeading 
            subtitle="Our Catalogue" 
            title="Precision Products" 
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Industrial Nuts", img: nutImg, cat: "Fasteners" },
              { name: "SS Bolts", img: boltImg, cat: "Heavy Duty" },
              { name: "Precision Screws", img: screwImg, cat: "General Purpose" }
            ].map((prod, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="group bg-white p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <div className="h-64 bg-gray-50 mb-6 flex items-center justify-center overflow-hidden p-8">
                  <img 
                    src={prod.img} 
                    alt={prod.name} 
                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="flex justify-between items-end">
                  <div>
                    <span className="text-xs text-accent font-bold uppercase tracking-wider block mb-1">{prod.cat}</span>
                    <h3 className="text-xl font-display font-bold text-primary group-hover:text-accent transition-colors">{prod.name}</h3>
                  </div>
                  <Link href="/products" className="w-10 h-10 bg-primary flex items-center justify-center text-white group-hover:bg-accent transition-colors">
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/products">
              <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white rounded-none h-12 px-8 uppercase tracking-wider font-bold">
                View All Products
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          {/* Abstract pattern or texture could go here */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6 uppercase">Ready to order?</h2>
          <p className="text-gray-300 max-w-2xl mx-auto mb-10 text-lg">
            Contact us today for a custom quote. We handle bulk orders with precision and speed.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-white min-w-[200px] h-14 rounded-none uppercase font-bold tracking-wider text-lg shadow-2xl shadow-accent/20">
              Get a Quote
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
