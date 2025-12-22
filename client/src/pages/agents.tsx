import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AGENTS, Agent } from "@/lib/data";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Video, Phone, MessageSquare, Star, Search } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

export default function AgentsPage() {
  const [filter, setFilter] = useState<string>("all");
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [isCallActive, setIsCallActive] = useState(false);
  const [callType, setCallType] = useState<"video" | "voice">("video");

  const categories = ["all", "health", "career", "academic", "finance", "social", "personal"];

  const filteredAgents = filter === "all" 
    ? AGENTS 
    : AGENTS.filter(a => a.category === filter);

  const startCall = (type: "video" | "voice") => {
    setCallType(type);
    setIsCallActive(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Navbar />
      
      <div className="pt-32 pb-20 container mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Meet Your Counselors</h1>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Select a specialized agent to begin your session. All conversations are private and secure.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 capitalize
                ${filter === cat 
                  ? "bg-slate-900 text-white shadow-lg scale-105" 
                  : "bg-white text-slate-500 hover:bg-slate-100 border border-slate-200"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredAgents.map((agent) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={agent.id}
                className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group"
              >
                <div className="relative h-48 overflow-hidden bg-slate-100">
                  <img 
                    src={agent.avatar} 
                    alt={agent.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-bold text-slate-700 flex items-center gap-1">
                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    4.9
                  </div>
                  {agent.isOnline && (
                    <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-emerald-500/90 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                      Online
                    </div>
                  )}
                </div>
                
                <div className="p-6">
                  <div className="mb-4">
                    <Badge variant="secondary" className="mb-2 capitalize bg-slate-100 text-slate-600 hover:bg-slate-200">
                      {agent.category}
                    </Badge>
                    <h3 className="text-xl font-bold text-slate-900">{agent.name}</h3>
                    <p className="text-primary text-sm font-medium">{agent.specialty}</p>
                  </div>
                  
                  <p className="text-slate-500 text-sm mb-6 line-clamp-2">
                    {agent.description}
                  </p>

                  <div className="flex gap-2">
                    <Button 
                      className="flex-1 bg-slate-900 hover:bg-slate-800"
                      onClick={() => setSelectedAgent(agent)}
                    >
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Chat
                    </Button>
                    <Button 
                      variant="outline"
                      className="flex-1 border-slate-200"
                      onClick={() => {
                        setSelectedAgent(agent);
                        startCall("video");
                      }}
                    >
                      <Video className="w-4 h-4 mr-2" />
                      Call
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Profile Dialog */}
      <Dialog open={!!selectedAgent && !isCallActive} onOpenChange={(open) => !open && setSelectedAgent(null)}>
        <DialogContent className="sm:max-w-2xl p-0 overflow-hidden bg-white">
          {selectedAgent && (
            <div className="flex flex-col md:flex-row h-full">
              <div className="w-full md:w-2/5 h-64 md:h-auto relative">
                 <img 
                    src={selectedAgent.avatar} 
                    alt={selectedAgent.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6 md:hidden">
                    <div className="text-white">
                      <h2 className="text-2xl font-bold">{selectedAgent.name}</h2>
                      <p className="opacity-90">{selectedAgent.specialty}</p>
                    </div>
                  </div>
              </div>
              <div className="p-8 md:w-3/5 flex flex-col justify-center">
                <div className="hidden md:block mb-6">
                  <h2 className="text-3xl font-bold text-slate-900">{selectedAgent.name}</h2>
                  <p className="text-primary font-medium text-lg">{selectedAgent.specialty}</p>
                </div>
                
                <p className="text-slate-600 mb-8 leading-relaxed">
                  {selectedAgent.description}
                  <br /><br />
                  "I'm here to listen without judgment and provide you with the best tools to navigate your situation."
                </p>

                <div className="grid grid-cols-2 gap-4">
                  <Button size="lg" className="col-span-2" onClick={() => startCall("video")}>
                    <Video className="w-4 h-4 mr-2" />
                    Start Video Session
                  </Button>
                  <Button size="lg" variant="secondary" onClick={() => startCall("voice")}>
                    <Phone className="w-4 h-4 mr-2" />
                    Voice Call
                  </Button>
                  <Button size="lg" variant="outline">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Message
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Call Interface Simulation */}
      <Dialog open={isCallActive} onOpenChange={setIsCallActive}>
        <DialogContent className="sm:max-w-4xl h-[80vh] p-0 bg-slate-900 border-none text-white flex flex-col">
          <div className="flex-1 relative overflow-hidden flex items-center justify-center bg-slate-950 rounded-t-lg">
             {/* Fake Video Stream */}
             {callType === 'video' ? (
                <div className="absolute inset-0">
                  <img 
                    src={selectedAgent?.avatar} 
                    className="w-full h-full object-cover opacity-50 blur-sm scale-105" 
                    alt="background"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                     <img 
                      src={selectedAgent?.avatar} 
                      className="w-32 h-32 md:w-48 md:h-48 rounded-full border-4 border-white/10 shadow-2xl object-cover" 
                      alt="agent"
                    />
                  </div>
                  <div className="absolute top-4 right-4 w-32 h-48 bg-slate-800 rounded-lg border border-slate-700 shadow-xl overflow-hidden hidden md:block">
                     <div className="w-full h-full flex items-center justify-center bg-slate-700 text-slate-500 text-xs">
                       You
                     </div>
                  </div>
                </div>
             ) : (
               <div className="flex flex-col items-center gap-6 animate-pulse">
                  <div className="w-32 h-32 rounded-full bg-slate-800 flex items-center justify-center border-4 border-primary/20">
                     <img src={selectedAgent?.avatar} className="w-full h-full rounded-full object-cover opacity-80" />
                  </div>
                  <div className="text-center">
                    <h3 className="text-2xl font-bold">{selectedAgent?.name}</h3>
                    <p className="text-primary">Voice Connected 00:42</p>
                  </div>
               </div>
             )}
          </div>
          
          <div className="h-24 bg-slate-900 flex items-center justify-center gap-6 border-t border-slate-800 rounded-b-lg">
            <button className="p-4 rounded-full bg-slate-800 hover:bg-slate-700 transition-colors">
              <MessageSquare className="w-6 h-6" />
            </button>
            <button 
              className="p-4 rounded-full bg-red-500 hover:bg-red-600 transition-colors shadow-lg shadow-red-500/20"
              onClick={() => setIsCallActive(false)}
            >
              <Phone className="w-6 h-6 rotate-[135deg]" />
            </button>
            <button className="p-4 rounded-full bg-slate-800 hover:bg-slate-700 transition-colors">
              <Video className="w-6 h-6" />
            </button>
          </div>
        </DialogContent>
      </Dialog>
      
      <Footer />
    </div>
  );
}
