import { Leaf, Twitter, Instagram, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-50 border-t py-12 md:py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-primary/10 p-2 rounded-full">
                <Leaf className="w-5 h-5 text-primary" />
              </div>
              <span className="font-serif text-xl font-bold text-slate-900">
                MindfulAI
              </span>
            </div>
            <p className="text-slate-500 max-w-sm leading-relaxed">
              Democratizing access to specialized counseling through compassionate AI technology. 
              We believe everyone deserves guidance.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-slate-900 mb-4">Platform</h4>
            <ul className="space-y-2 text-slate-500">
              <li className="hover:text-primary cursor-pointer transition-colors">Find a Counselor</li>
              <li className="hover:text-primary cursor-pointer transition-colors">How it Works</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Pricing</li>
              <li className="hover:text-primary cursor-pointer transition-colors">For Enterprise</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-4">Company</h4>
            <ul className="space-y-2 text-slate-500">
              <li className="hover:text-primary cursor-pointer transition-colors">About Us</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Careers</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Privacy Policy</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Contact</li>
            </ul>
          </div>
        </div>

        <div className="border-t pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-sm">
            © {new Date().getFullYear()} MindfulAI Inc. All rights reserved.
          </p>
          <div className="flex gap-4">
            <div className="p-2 rounded-full bg-slate-100 text-slate-500 hover:bg-primary/10 hover:text-primary transition-colors cursor-pointer">
              <Twitter className="w-4 h-4" />
            </div>
            <div className="p-2 rounded-full bg-slate-100 text-slate-500 hover:bg-primary/10 hover:text-primary transition-colors cursor-pointer">
              <Instagram className="w-4 h-4" />
            </div>
            <div className="p-2 rounded-full bg-slate-100 text-slate-500 hover:bg-primary/10 hover:text-primary transition-colors cursor-pointer">
              <Linkedin className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
