import { motion } from 'motion/react';
import { Phone, Mail, Clock, MapPin } from 'lucide-react';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export default function Contact() {
  return (
    <div className="flex flex-col">
      {/* Contact Hero */}
      <section className="bg-primary pt-32 pb-16 text-white text-center">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div {...fadeIn}>
            <h1 className="text-5xl md:text-7xl font-display font-black mb-4 uppercase">Get in Touch</h1>
            <p className="text-xl text-white/70 max-w-2xl mx-auto italic decoration-accent underline underline-offset-8">
              Fast, professional HVAC help is just a message or call away.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Split */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Form */}
            <motion.div 
              {...fadeIn}
              className="bg-bg-alt p-8 md:p-12 rounded-sm border-l-8 border-primary shadow-sm"
            >
              <h2 className="text-3xl font-display font-black text-primary mb-8 uppercase tracking-tight">Request a Quote</h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-gray-500">Full Name</label>
                    <input type="text" className="w-full bg-white border border-gray-200 px-6 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent transition-all" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-gray-500">Phone Number</label>
                    <input type="tel" className="w-full bg-white border border-gray-200 px-6 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent transition-all" placeholder="(555) 000-0000" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-500">Service Type</label>
                  <select className="w-full bg-white border border-gray-200 px-6 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent transition-all uppercase font-bold text-xs">
                    <option>AC Repair</option>
                    <option>New AC Installation</option>
                    <option>Heating/Furnace Service</option>
                    <option>Emergency Service</option>
                    <option>Duct Cleaning</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-500">Message / Issue Details</label>
                  <textarea rows={4} className="w-full bg-white border border-gray-200 px-6 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent transition-all" placeholder="Tell us how we can help..."></textarea>
                </div>
                <button type="submit" className="btn-accent w-full py-5">
                  SEND MY REQUEST
                </button>
              </form>
            </motion.div>

            {/* Info */}
            <div className="space-y-12">
              <motion.div {...fadeIn}>
                <h3 className="text-sm font-black uppercase tracking-[0.2em] text-accent mb-4 inline-block bg-primary px-4 py-1 rounded">Direct Contact</h3>
                <div className="space-y-8">
                  <div>
                    <a href="tel:5551234567" className="text-4xl md:text-5xl font-display font-black text-primary hover:text-accent transition-colors">
                      (555) 123-4567
                    </a>
                    <p className="text-gray-500 font-bold mt-2 flex items-center gap-2 italic">
                      <Clock size={16} className="text-accent" fill="currentColor" />
                      24/7 Emergency Dispatch Available
                    </p>
                  </div>
                  <div className="flex items-center gap-4 text-xl text-primary font-bold">
                    <Mail className="text-accent" size={24} />
                    <span>service@crawfordsons.com</span>
                  </div>
                  <div className="flex items-start gap-4 text-xl text-primary font-bold">
                    <MapPin className="text-accent mt-1" size={24} />
                    <span>123 HVAC Lane,<br />Comfort City, ST 12345</span>
                  </div>
                </div>
              </motion.div>

              <motion.div {...fadeIn} className="bg-primary text-white p-8 rounded-sm border-r-8 border-accent">
                 <h4 className="font-display font-black uppercase tracking-widest mb-6 border-b border-white/10 pb-4">Business Hours</h4>
                 <div className="space-y-4 font-bold text-white/80">
                    <div className="flex justify-between">
                      <span>Mon - Fri</span>
                      <span>7:00 AM - 7:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Saturday</span>
                      <span>8:00 AM - 4:00 PM</span>
                    </div>
                    <div className="flex justify-between text-accent">
                      <span>Sunday</span>
                      <span>EMERGENCY ONLY</span>
                    </div>
                 </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark CTA */}
      <section className="py-32 bg-primary text-white text-center">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div {...fadeIn}>
            <p className="text-accent font-display font-black text-2xl uppercase tracking-[0.3em] mb-6">Stop Sweating It.</p>
            <h2 className="text-5xl md:text-7xl font-display font-black uppercase mb-12 leading-tight">Call Crawford & Sons Today.</h2>
            <div className="flex flex-col items-center gap-8">
              <a href="tel:5551234567" className="text-4xl md:text-6xl font-display font-black hover:text-accent transition-colors">
                (555) 123-4567
              </a>
              <button className="btn-accent px-12 py-5">
                GET MY FREE ESTIMATE
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
