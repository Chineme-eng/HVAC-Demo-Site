import { motion } from 'motion/react';
import { Wind, Snowflake, Flame, Droplets, ShieldCheck, Zap, ArrowRight, MapPin, CreditCard } from 'lucide-react';
import { Link } from 'react-router-dom';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export default function Services() {
  const allServices = [
    {
      title: "Air Conditioning Installation",
      emoji: "❄️",
      desc: "Upgrade to a modern, energy-efficient cooling system. We assess your home's layout to recommend the perfect unit size for maximum efficiency.",
      bullets: ["Precision sizing calculations", "High-SEER rated equipment", "Quiet operation technology", "Full system testing"]
    },
    {
      title: "AC Repair & Maintenance",
      emoji: "🛠️",
      desc: "Don't sweat a breakdown. Our expert technicians diagnose issues quickly and provide lasting repairs for all major cooling brands.",
      bullets: ["Refrigerant leak detection", "Compressor & fan repairs", "Annual check-up plans", "Filter replacements"]
    },
    {
      title: "Heating & Furnace Services",
      emoji: "🔥",
      desc: "Keep the chill out with our reliable heating solutions. From furnace repairs to brand new heat pump installations, we've got you covered.",
      bullets: ["Gas & electric furnaces", "Heat pump specialists", "Pilot light & ignition repair", "Thermostat integration"]
    },
    {
      title: "Duct Cleaning & Sealing",
      emoji: "🧹",
      desc: "Improve your air quality and system efficiency. We remove dust, pet dander, and allergens while sealing leaks that waste energy.",
      bullets: ["HEPA-filtered vacuuming", "Sanitization treatments", "Air leak detection", "Improved airflow balance"]
    },
    {
      title: "24/7 Emergency HVAC",
      emoji: "🚨",
      desc: "Heating or cooling failures don't wait for business hours. Neither do we. Our emergency response team is available 24/7/365.",
      bullets: ["Guaranteed prompt arrival", "Stocked repair vans", "Clear emergency pricing", "Residential & Commercial"]
    },
    {
      title: "Indoor Air Quality",
      emoji: "🌬️",
      desc: "Safe, healthy air is essential. We install advanced filtration and purification systems to remove 99.9% of airborne particles.",
      bullets: ["UV-C light purification", "Whole-home humidifiers", "Advanced HEPA filtration", "CO detector testing"]
    }
  ];

  return (
    <div className="flex flex-col">
      {/* Services Hero */}
      <section className="bg-primary pt-32 pb-20 text-white relative flex items-center">
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-2xl">
            <nav className="flex gap-2 text-accent/80 font-bold uppercase text-xs tracking-widest mb-6">
              <Link to="/" className="hover:text-accent">Home</Link>
              <span>/</span>
              <span>Services</span>
            </nav>
            <h1 className="text-5xl md:text-6xl font-display font-black mb-4 uppercase">Our HVAC Services</h1>
            <p className="text-xl text-white/80 leading-relaxed font-sans">
              Expert heating, cooling, and air quality solutions designed to keep your home comfortable year-round.
            </p>
          </div>
        </div>
      </section>

      {/* Main Services Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-16">
            {allServices.map((service, idx) => (
              <motion.div 
                key={idx} 
                {...fadeIn}
                className="bg-bg-alt p-8 md:p-12 rounded-sm border-l-8 border-primary flex flex-col md:flex-row gap-8 items-start hover:shadow-lg transition-shadow"
              >
                <div className="bg-primary p-4 rounded-sm shrink-0 text-4xl flex items-center justify-center w-20 h-20">
                  {service.emoji}
                </div>
                <div className="flex-1 space-y-4">
                  <h3 className="text-3xl font-display font-black text-primary uppercase tracking-tight">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed text-lg">{service.desc}</p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-6">
                    {service.bullets.map((bullet, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-gray-700 font-medium">
                        <ShieldCheck className="text-accent shrink-0" size={16} />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                  <button className="btn-accent w-full sm:w-auto uppercase tracking-widest text-sm">
                    Get a Quote
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Area */}
      <section className="py-24 bg-primary text-white overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
             <motion.div {...fadeIn}>
                <h2 className="text-4xl md:text-5xl font-display font-black mb-8 uppercase leading-tight">
                  Proudly Serving<br />The Region
                </h2>
                <p className="text-white/70 text-lg mb-10 max-w-lg">
                  Based in Comfort City, we bring fast and reliable service to homeowners throughout the surrounding counties.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {["Comfort City", "Oak Ridge", "West Plains", "Pine Creek", "River Valley", "Summit Hills", "Maple Grove", "Stone Valley"].map((city, i) => (
                    <div key={i} className="flex items-center gap-3 bg-white/5 p-4 rounded-xl">
                      <MapPin className="text-accent shrink-0" size={18} />
                      <span className="font-bold tracking-wide uppercase text-sm">{city}</span>
                    </div>
                  ))}
                </div>
             </motion.div>
             <motion.div 
               {...fadeIn}
               className="relative rounded-3xl overflow-hidden grayscale brightness-75 border-4 border-accent"
             >
                <img 
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2670&auto=format&fit=crop" 
                  alt="City Map Representation" 
                  className="w-full h-full object-cover aspect-video"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                   <div className="bg-accent p-4 rounded-full animate-pulse shadow-2xl">
                      <MapPin className="text-primary" size={32} />
                   </div>
                </div>
             </motion.div>
          </div>
        </div>
      </section>

      {/* The Crawford Standard */}
      <section className="bg-bg-alt py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16 px-4">
             <h2 className="text-4xl md:text-5xl font-display font-black text-primary uppercase mb-4 tracking-tight">The Crawford Standard</h2>
             <p className="text-gray-500 text-xl font-medium max-w-2xl mx-auto italic">What sets our family apart from the big corporate franchises.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { 
                title: "Honest Pricing", 
                desc: "No hidden fees, no surprise diagnostics, and no high-pressure sales. You get a firm, written quote before any work begins on your home." 
              },
              { 
                title: "Expert Respect", 
                desc: "Our technicians are background-checked and NATE-certified. They treat your home like their own, wearing shoe covers and keeping the workspace spotless." 
              },
              { 
                title: "Direct Access", 
                desc: "When you call, you talk to a local professional, not a distant call center. We're part of the community and we stand behind every single repair." 
              }
            ].map((feature, i) => (
              <div key={i} className="bg-white p-12 rounded-sm border-t-8 border-accent shadow-xl text-center group hover:-translate-y-2 transition-transform duration-300">
                <h3 className="text-2xl font-display font-black text-primary uppercase mb-6 tracking-tight group-hover:text-accent transition-colors">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed font-semibold">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Financing Banner */}
      <section className="bg-accent py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="bg-primary p-8 md:p-16 rounded-sm flex flex-col md:flex-row items-center justify-between gap-12 text-white border-l-[12px] border-accent">
            <div className="flex-1 space-y-4">
               <div className="inline-flex items-center gap-2 bg-accent/20 text-accent px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest">
                  <CreditCard size={14} />
                  Financing Options
               </div>
               <h2 className="text-4xl md:text-5xl font-display font-black leading-tight">Flexible Financing Available</h2>
               <p className="text-xl text-white/70">Don't let cost stop your comfort. Apply in minutes for our low-interest payment plans.</p>
            </div>
            <button className="btn-accent px-12 py-6 text-lg shrink-0 whitespace-nowrap">
              APPLY NOW
            </button>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-white text-center">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <motion.div {...fadeIn}>
            <p className="text-primary font-display font-black text-6xl uppercase mb-6">Not sure what you need?</p>
            <p className="text-gray-500 text-2xl mb-12 italic">We'll diagnose your system's issues and provide a clear, fair recommendation.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link to="/contact-about" className="btn-accent w-full sm:w-auto px-10 py-5">
                REQUEST A SERVICE
              </Link>
              <div className="flex items-center gap-4 text-primary font-display font-black text-3xl">
                <p className="text-sm font-sans font-bold uppercase tracking-widest text-gray-400">Call Now:</p>
                <a href="tel:5551234567">(555) 123-4567</a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
