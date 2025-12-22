import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar />
      
      {/* Header */}
      <section className="pt-32 pb-16 bg-slate-50">
        <div className="container mx-auto px-6 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold text-slate-900 mb-6"
          >
            Empowering Minds with <span className="text-primary italic font-serif">Compassion</span>
          </motion.h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
            We are bridging the gap between mental health needs and accessible support through 
            advanced, empathetic AI technology.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-slate-100 relative z-10">
                <img 
                  src="https://images.unsplash.com/photo-1573497620053-ea5300f94f21?auto=format&fit=crop&q=80" 
                  alt="Team meeting" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10" />
              <div className="absolute -top-8 -left-8 w-64 h-64 bg-blue-100 rounded-full blur-3xl -z-10" />
            </div>
            
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Our Mission</h2>
              <p className="text-slate-500 mb-6 leading-relaxed">
                Mental health resources are often expensive, inaccessible, or stigmatized. 
                MindfulAI was born from a simple belief: everyone deserves a safe space to talk, 
                reflect, and grow, regardless of their circumstances.
              </p>
              <p className="text-slate-500 mb-8 leading-relaxed">
                By leveraging state-of-the-art language models, we create specialized agents 
                that can provide immediate, judgment-free support across various domains of life, 
                from emotional well-being to career development.
              </p>
              
              <ul className="space-y-4">
                {[
                  "24/7 Availability worldwide",
                  "Private and anonymous sessions",
                  "Specialized domain knowledge",
                  "Evidence-based support frameworks"
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-slate-700 font-medium">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-slate-900 text-white text-center">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Ready to start your journey?</h2>
          <button className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-full text-lg font-bold transition-all hover:scale-105 shadow-xl shadow-primary/20">
            Chat with an Agent Now
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
