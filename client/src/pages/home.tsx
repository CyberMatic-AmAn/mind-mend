import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/home/Hero";
import { Footer } from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { Activity, BookOpen, Heart, Briefcase, DollarSign, Users } from "lucide-react";

export default function Home() {
  const features = [
    { icon: Heart, title: "Health & Wellness", desc: "Holistic advice for your physical and mental well-being." },
    { icon: Briefcase, title: "Career Growth", desc: "Navigate your professional path with expert insights." },
    { icon: BookOpen, title: "Academic Support", desc: "Study strategies and educational guidance for students." },
    { icon: DollarSign, title: "Financial Planning", desc: "Smart money management and investment basics." },
    { icon: Users, title: "Relationships", desc: "Building stronger connections with family and friends." },
    { icon: Activity, title: "Personal Growth", desc: "Unlock your potential and mindfulness practices." },
  ];

  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />
      <Hero />

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900">Comprehensive Support</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              Our AI agents are trained on specialized knowledge bases to provide accurate, 
              empathetic, and actionable advice across all life's domains.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="p-8 rounded-2xl bg-slate-50 hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-slate-100"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 text-primary">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-900">{feature.title}</h3>
                <p className="text-slate-500 leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1519681393798-3828fb409032?auto=format&fit=crop&q=80')] opacity-10 bg-cover bg-fixed" />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <BookOpen className="w-12 h-12 text-primary mx-auto mb-8 opacity-80" />
          <blockquote className="text-2xl md:text-4xl font-serif leading-relaxed max-w-4xl mx-auto mb-8">
            "The greatest weapon against stress is our ability to choose one thought over another."
          </blockquote>
          <cite className="text-slate-400 not-italic">— William James</cite>
        </div>
      </section>

      <Footer />
    </div>
  );
}
