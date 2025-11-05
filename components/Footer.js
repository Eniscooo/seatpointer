"use client";
import { useState } from "react";
import Newsletter from "./Newsletter"; 

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      alert(`Thanks for subscribing, ${email}!`);
      setEmail("");
    }
  };

  return (
    <footer className=" z-10 bg-black text-black overflow-hidden rounded-t-[45%] ">
      {/* ✅ Newsletter Section */}
      <div className="h-34 flex flex-col items-center justify-center mb-6 mt-4">
        
        <Newsletter/>
      </div>
      

      {/* Footer Main Content */}
      <div className="border-t border-gray-800 pt-10 pb-12 px-8 ">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold text-[#D4AF37] mb-3">
              SeatPointer
            </h2>
            <p className="text-sm text-gray-400 leading-relaxed">
              Your trusted source for Broadway and live event tickets. Experience
              the magic of the stage with verified and secure purchases.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-[#D4AF37] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2 text-gray-300">
              <li><a href="/" className="hover:text-white transition">Home</a></li>
              <li><a href="/shows" className="hover:text-white transition">Shows</a></li>
              <li><a href="/about" className="hover:text-white transition">About</a></li>
              <li><a href="/contact" className="hover:text-white transition">Contact</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold text-[#D4AF37] mb-4">
              Support
            </h3>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-white transition">Help Center</a></li>
              <li><a href="#" className="hover:text-white transition">Refund Policy</a></li>
              <li><a href="#" className="hover:text-white transition">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h3 className="text-lg font-semibold text-[#D4AF37] mb-4">
              Follow Us
            </h3>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-[#3B82F6] transition">
                <i className="fab fa-facebook-f text-xl"></i>
              </a>
              <a href="#" className="hover:text-[#3B82F6] transition">
                <i className="fab fa-twitter text-xl"></i>
              </a>
              <a href="#" className="hover:text-[#3B82F6] transition">
                <i className="fab fa-instagram text-xl"></i>
              </a>
              <a href="#" className="hover:text-[#3B82F6] transition">
                <i className="fab fa-youtube text-xl"></i>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-800 mt-10 pt-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} SeatPointer — All Rights Reserved.
      </div>
    </footer>
  );
}
