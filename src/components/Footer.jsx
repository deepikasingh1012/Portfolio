import React from "react";
import { Mail, Linkedin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-8 mt-12">
      <div className="max-w-6xl mx-auto px-6 text-center space-y-4">
        <h2 className="text-lg font-semibold">Let’s Connect</h2>
        <div className="flex justify-center gap-6">
          <a href="mailto:Deepika.singh1012@gmail.com" className="flex items-center gap-2 hover:text-white">
            <Mail size={18} /> Email
          </a>
          <a href="tel:9970883499" className="flex items-center gap-2 hover:text-white">
            <Phone size={18} /> Call
          </a>
          <a href="https://linkedin.com/in/deepikasingh10" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-white">
            <Linkedin size={18} /> LinkedIn
          </a>
        </div>
        <p className="text-sm text-gray-500">© {new Date().getFullYear()} Deepika Singh. All rights reserved.</p>
      </div>
    </footer>
  );
}
