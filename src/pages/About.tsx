import { motion } from 'motion/react';
import { ChevronDown, ChevronUp, Star, Award, ShieldCheck, CheckSquare, Clock } from 'lucide-react';
import { useState } from 'react';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

function FAQItem({ question, answer, isOpen, onToggle }: { question: string; answer: string; isOpen: boolean; onToggle: () => void; [key: string]: any }) {
  return (
    <div className="border-b border-gray-200">
      <button 
        className="w-full py-6 flex justify-between items-center text-left focus:outline-none group"
        onClick={onToggle}
      >
        <span className="text-xl font-display font-black text-primary uppercase tracking-tight group-hover:text-accent transition-colors">{question}</span>
        {isOpen ? <ChevronUp className="text-accent" /> : <ChevronDown className="text-accent" />}
      </button>
      <motion.div 
        initial={false}
        animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
        className="overflow-hidden"
      >
        <p className="pb-6 text-gray-600 text-lg leading-relaxed">{answer}</p>
      </motion.div>
    </div>
  );
}

export default function About() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  
  const faqsData = [
    { question: "How often should I service my AC?", answer: "We recommend a professional tune-up at least once a year, ideally in the spring before the heavy cooling season begins. This ensures efficiency and longevity." },
    { question: "Do you offer emergency service?", answer: "Yes! We are available 24/7, 365 days a year for urgent heating, cooling, and plumbing emergencies. Call us immediately at (555) 123-4567." },
    { question: "What brands do you work with?", answer: "We service and install all major brands, including Lennox, Carrier, Trane, Rheem, and more. Our technicians are trained on all modern HVAC technologies." },
    { question: "How much does a new system cost?", answer: "Costs vary depending on your home's square footage and efficiency needs. We provide free, detailed estimates with transparent pricing for all new installs." },
    { question: "Are your technicians certified?", answer: "Every Crawford & Sons technician is NATE-certified, background-checked, and regularly undergoes training on the latest HVAC standards." },
    { question: "Do you offer financing?", answer: "Yes, we have several flexible payment plans available to help fit your new system or major repair into your monthly budget." }
  ];

  return (
    <div className="flex flex-col">
      {/* About Hero */}
      <section className="bg-primary pt-32 pb-16 text-white text-center">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div {...fadeIn}>
            <h1 className="text-5xl md:text-7xl font-display font-black mb-4 uppercase">About Our Family</h1>
            <p className="text-xl text-white/70 max-w-2xl mx-auto italic underline decoration-accent underline-offset-8">
              Three generations of expert HVAC service in the Comfort City region.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
               {...fadeIn}
               className="relative rounded-sm overflow-hidden border-4 border-primary shadow-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1552083375-1447ce886485?q=80&w=2670&auto=format&fit=crop" 
                alt="Family on Couch in a Comfortable Home" 
                className="w-full h-full object-cover aspect-video lg:aspect-square"
              />
              <div className="absolute inset-x-0 bottom-0 p-8 bg-primary/90 text-white">
                 <p className="font-display font-black text-2xl uppercase tracking-tight text-accent">Family Owned — Your Peace of Mind</p>
              </div>
            </motion.div>
            <motion.div {...fadeIn} className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-display font-black text-primary uppercase leading-tight">
                A Family Business Built on Trust
              </h2>
              <div className="space-y-6 text-gray-600 text-lg leading-relaxed font-medium">
                <p>
                  Started in 1998 by Mike Crawford, Crawford & Sons has grown from a single truck operation into the region's most trusted name in home comfort. Mike's vision was simple: treat every customer's home as if it were his own.
                </p>
                <p>
                  Today, Mike is joined by his two sons, carrying on the legacy of expert craftsmanship and honest business practices. We aren't just selling HVAC systems; we're building long-term relationships with our neighbors.
                </p>
              </div>
              
              <div className="grid grid-cols-3 gap-4 pt-4">
                 {[
                   { icon: Award, label: "NATE Certified" },
                   { icon: ShieldCheck, label: "EPA Certified" },
                   { icon: CheckSquare, label: "BBB A+ Rated" }
                 ].map((badge, i) => (
                   <div key={i} className="flex flex-col items-center text-center gap-3 bg-bg-alt p-6 rounded-sm border-l-4 border-primary shadow-sm hover:translate-y-[-4px] transition-transform">
                      <badge.icon className="text-accent fill-primary" size={32} />
                      <span className="text-[10px] font-black uppercase tracking-widest text-primary leading-tight">{badge.label}</span>
                   </div>
                 ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-bg-alt">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
           <div className="text-center mb-16 px-4">
              <h2 className="text-4xl md:text-5xl font-display font-black text-primary mb-4 uppercase">Common Questions</h2>
              <p className="text-gray-500 text-xl font-medium">Everything you need to know about your home comfort.</p>
           </div>
           <motion.div 
             {...fadeIn}
             className="space-y-0 border-t border-gray-200 px-4"
           >
              {faqsData.map((faq, i) => (
                <FAQItem 
                  key={i} 
                  question={faq.question} 
                  answer={faq.answer} 
                  isOpen={openFaqIndex === i}
                  onToggle={() => setOpenFaqIndex(openFaqIndex === i ? null : i)}
                />
              ))}
           </motion.div>
        </div>
      </section>
    </div>
  );
}
