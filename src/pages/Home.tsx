import { CheckCircle, ArrowRight, Star, Users, Briefcase, ShieldCheck, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?q=80&w=2670&auto=format&fit=crop" 
            alt="Commercial HVAC System" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#111111] opacity-50 z-10"></div>
          {/* Subtle grid pattern instead of heavy geometry */}
          <div className="absolute inset-0 z-10 opacity-10 pointer-events-none bg-[radial-gradient(#E7ED45_1px,transparent_1px)] [background-size:20px_20px]"></div>
        </div>

        <div className="container mx-auto px-4 md:px-10 relative z-20 text-white">
          <motion.div 
            initial={{ opacity: 0, x: -30 }} 
            animate={{ opacity: 1, x: 0 }} 
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <h1 className="text-6xl md:text-8xl font-display font-black leading-[0.9] mb-6 uppercase">
              Your Comfort,<br /><span className="text-accent">Our Commitment.</span>
            </h1>
            <p className="text-lg md:text-xl font-sans text-white/90 mb-10 leading-relaxed max-w-2xl border-l-4 border-accent pl-6 py-2 font-medium">
              Crawford & Sons — Family-Owned HVAC Experts Serving the Greater Comfort City Region with Trust and Reliability.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Link to="/contact" className="btn-accent text-center px-10 py-5">
                GET A FREE QUOTE
              </Link>
              <a href="tel:5551234567" className="btn-outline text-center px-10 py-5">
                CALL US NOW
              </a>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-accent text-xl">★★★★★</span>
              <span className="font-bold text-sm uppercase tracking-wider">Rated 5 Stars by 200+ Homeowners</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Bar */}
      <div className="bg-primary py-4 border-y border-black/10">
        <div className="container mx-auto px-4 md:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
            {[
              "Licensed & Insured",
              "24/7 Emergency Service",
              "Family Owned Since 1998",
              "Satisfaction Guaranteed"
            ].map((text, idx) => (
              <div key={idx} className="flex items-center gap-3 justify-center text-white">
                <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center shrink-0">
                  <span className="text-primary text-[10px] font-black">✓</span>
                </div>
                <span className="font-display font-bold uppercase tracking-wider text-[10px] md:text-xs">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Services Preview */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-10">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-16 gap-6">
            <div className="text-center md:text-left">
              <p className="text-primary font-bold uppercase text-xs tracking-[0.3em] mb-2 font-display">Professional Solutions</p>
              <h2 className="text-4xl md:text-5xl font-display font-black text-primary uppercase">What We Do</h2>
            </div>
            <Link to="/services" className="text-xs font-black uppercase tracking-widest border-b-2 border-primary pb-1 hover:text-accent hover:border-accent transition-all shrink-0">
              View All Services
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "AC Installation", emoji: "❄️", desc: "Energy-efficient cooling systems tailored to your home's square footage." },
              { title: "AC Repair", emoji: "🛠️", desc: "Fast diagnosis and repair for all major brands, restoring your comfort in no time." },
              { title: "Heating & Furnace", emoji: "🔥", desc: "Keep your family warm with expert furnace repair and replacement services." },
              { title: "Duct Cleaning", emoji: "🧹", desc: "Improve your indoor air quality and system efficiency with thorough cleaning." },
              { title: "Emergency HVAC", emoji: "🚨", desc: "Heating or cooling failures at 2AM? Our specialist teams are on standby." },
              { title: "Air Quality", emoji: "🌬️", desc: "Whole-home filtration systems to remove allergens and protect your family's health." }
            ].map((service, idx) => (
              <motion.div 
                key={idx} 
                {...fadeIn}
                className="geometric-card min-h-[220px] flex flex-col"
              >
                <div className="mb-4">
                  <div className="w-10 h-10 bg-bg-alt rounded-sm flex items-center justify-center text-xl">
                    {service.emoji}
                  </div>
                </div>
                <h3 className="text-sm font-black text-primary mb-3 leading-tight uppercase tracking-widest">{service.title}</h3>
                <p className="text-xs text-gray-500 mb-6 leading-relaxed flex-grow">{service.desc}</p>
                <Link to="/services" className="inline-flex items-center gap-2 font-black text-primary uppercase text-[10px] tracking-widest hover:text-accent transition-colors">
                  Learn More <ArrowRight size={12} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose split */}
      <section className="py-24 bg-bg-alt">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeIn}>
              <h2 className="text-4xl md:text-5xl font-display font-black text-primary mb-8 uppercase leading-tight">
                Why Homeowners Choose Crawford & Sons
              </h2>
              <ul className="space-y-4">
                {[
                  { text: "Fast response times (under 2 hours for emergencies)", icon: Clock },
                  { text: "Transparent, upfront pricing — no hidden fees", icon: ShieldCheck },
                  { text: "NATE-certified, background-checked technicians", icon: Users },
                  { text: "Local, family-owned business focused on your trust", icon: Star },
                  { text: "Flexible financing options available for all systems", icon: Briefcase }
                ].map((point, idx) => (
                  <li key={idx} className="flex items-start gap-4 bg-white p-4 rounded-sm border-l-4 border-accent shadow-sm">
                    <point.icon className="text-primary mt-1 shrink-0" size={20} />
                    <span className="text-sm md:text-base text-gray-700 font-bold uppercase tracking-tight">{point.text}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div 
              {...fadeIn}
              className="relative rounded-3xl overflow-hidden shadow-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=2669&auto=format&fit=crop" 
                alt="Happy Technician" 
                className="w-full h-full object-cover aspect-square md:aspect-video lg:aspect-square"
              />
              <div className="absolute bottom-6 right-6 bg-accent p-8 rounded-2xl shadow-xl">
                 <p className="text-primary font-display font-black text-4xl italic">25+ Years</p>
                 <p className="text-primary font-bold uppercase tracking-widest text-xs">Excellence</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { num: "25+", label: "Years Experience" },
              { num: "5,000+", label: "Jobs Completed" },
              { num: "100%", label: "Satisfaction" },
              { num: "24/7", label: "Availability" }
            ].map((stat, idx) => (
              <div key={idx}>
                <p className="text-5xl md:text-6xl font-display font-black text-accent mb-2">{stat.num}</p>
                <p className="uppercase tracking-widest font-bold text-sm text-white/70">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-black text-primary mb-4 uppercase">Built on Trust</h2>
            <p className="text-gray-500 text-lg">Real stories from your neighbors in the local community.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4 md:px-0">
            {[
              { 
                name: "John Miller", 
                city: "Comfort City", 
                img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=2574&auto=format&fit=crop",
                text: "Crawford & Sons saved us when our AC died in 100-degree heat. They were here within 90 minutes and had us cooling again fast!" 
              },
              { 
                name: "Sarah Jenkins", 
                city: "West Plains", 
                img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=2574&auto=format&fit=crop",
                text: "The most professional HVAC company I've ever dealt with. Upfront pricing, cleaned up after themselves, and the new system works perfectly." 
              },
              { 
                name: "David Thompson", 
                city: "Oak Ridge", 
                img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2570&auto=format&fit=crop",
                text: "Family-owned and it shows. They treated my home like their own. I wouldn't trust anyone else with my furnace maintenance." 
              }
            ].map((review, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-sm border-l-4 border-accent shadow-xl relative"
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} className="text-accent fill-accent" />)}
                </div>
                <p className="text-gray-700 italic text-lg mb-8 leading-relaxed font-medium">"{review.text}"</p>
                <div className="flex items-center gap-4">
                  <img 
                    src={review.img} 
                    alt={review.name} 
                    className="w-14 h-14 rounded-full object-cover border-2 border-primary shadow-md"
                  />
                  <div>
                    <p className="font-display font-black text-primary text-sm uppercase tracking-tight leading-none mb-1">{review.name}</p>
                    <p className="text-gray-400 font-bold text-[10px] uppercase tracking-widest">{review.city}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent rounded-full -mr-48 -mt-48 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent rounded-full -ml-48 -mb-48 blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <motion.div {...fadeIn}>
            <h2 className="text-4xl md:text-6xl font-display font-black text-white mb-8 uppercase leading-tight">
              Ready for Fast, Reliable<br /><span className="text-accent italic">HVAC Service?</span>
            </h2>
            <div className="flex flex-col items-center gap-8">
              <Link to="/contact" className="btn-accent text-center px-16 py-6 text-xl">
                REQUEST A FREE QUOTE
              </Link>
              <div className="flex flex-col items-center">
                <p className="text-white/60 uppercase tracking-widest font-bold text-sm mb-2">Or call directly</p>
                <a href="tel:5551234567" className="text-3xl md:text-5xl font-display font-black text-white hover:text-accent transition-colors">
                  (555) 123-4567
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
