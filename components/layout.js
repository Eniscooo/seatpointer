"use client";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, User, ChevronDown } from "lucide-react";
import { useState, useRef, useEffect } from "react";

export default function Layout({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchActive, setSearchActive] = useState(false);
  const [query, setQuery] = useState("");
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [showsMenuOpen, setShowsMenuOpen] = useState(false);
  const searchRef = useRef(null);

  //  Close search when clicking outside or pressing ESC
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchActive(false);
      }
    };

    const handleEsc = (e) => {
      if (e.key === "Escape") setSearchActive(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEsc);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  //  Handle search submit
  const handleSearch = (e) => {
    e.preventDefault();
    const event = new CustomEvent("search-shows", { detail: query });
    window.dispatchEvent(event);
    setSearchActive(false);
    setQuery("");
  };

  return (
    
    <div className="min-h-screen flex flex-col bg-white text-black font-sans bg-red-300">
        
      
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-4 w-full z-50 bg-[#00003c] text-white">
        {/* Left Section */}
        <motion.div
          className="flex items-center space-x-10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/*  Logo and Brand */}
          <Link href="/" className="flex items-center space-x-2">
            <img
              src="/images.png" // update this to your logo path
              alt="SeatPointer Logo"
              className="w-8 h-8 object-contain"
            />
            <span className="text-2xl font-bold text-white">SeatPointer</span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-10 text-lg font-medium">
            <Link href="/" className="hover:text-[#3B82F6] transition">
              Home
            </Link>

            {/* Shows Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setShowsMenuOpen(true)}
              onMouseLeave={() => setShowsMenuOpen(false)}
            >
              <button className="flex items-center hover:text-[#3B82F6] transition">
                Shows <ChevronDown className="w-4 h-4 ml-1" />
              </button>

              <AnimatePresence>
                {showsMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute left-0 mt-2 w-48 bg-white text-black border border-gray-200 rounded-md shadow-lg z-50"
                  >
                    <Link
                      href="/shows/musicals"
                      className="block px-4 py-2 hover:bg-gray-100 transition"
                    >
                      Musicals
                    </Link>
                    <Link
                      href="/shows/concerts"
                      className="block px-4 py-2 hover:bg-gray-100 transition"
                    >
                      Concerts
                    </Link>
                    <Link
                      href="/shows/comedy"
                      className="block px-4 py-2 hover:bg-gray-100 transition"
                    >
                      Comedy
                    </Link>
                    <Link
                      href="/shows/theatre"
                      className="block px-4 py-2 hover:bg-gray-100 transition"
                    >
                      Theatre
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link href="/about" className="hover:text-[#3B82F6] transition">
              About
            </Link>
            <Link href="/contact" className="hover:text-[#3B82F6] transition">
              Contact
            </Link>
          </div>
        </motion.div>

        {/* Right Section */}
        <motion.div
          className="flex items-center space-x-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {/* Search Button */}
          <button
            onClick={() => setSearchActive(true)}
            className="p-2 rounded-full bg-[#1E3A8A]/40 hover:bg-[#3B82F6]/30 transition"
          >
            <Search className="w-5 h-5 text-[#3B82F6]" />
          </button>

          {/* User Dropdown Button */}
          <div className="relative">
            <button
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              className="flex items-center bg-black text-white font-semibold px-4 py-2 rounded-md hover:bg-gray-800 transition"
            >
              <User className="w-5 h-5 mr-2" />
              <ChevronDown className="w-4 h-4" />
            </button>

            <AnimatePresence>
              {userMenuOpen && (
                <motion.div
                  className="absolute right-0 mt-2 w-40 bg-black text-white rounded-md shadow-lg border border-gray-700 z-50"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <Link
                    href="/login"
                    className="block px-4 py-2 hover:bg-[#1E3A8A]/60 transition"
                    onClick={() => setUserMenuOpen(false)}
                  >
                    Login
                  </Link>
                  <Link
                    href="/signup"
                    className="block px-4 py-2 hover:bg-[#1E3A8A]/60 transition"
                    onClick={() => setUserMenuOpen(false)}
                  >
                    Sign Up
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-[#3B82F6] text-2xl"
          >
            ☰
          </button>
        </motion.div>
      </nav>

      {/*  Mobile Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="md:hidden bg-[#00003c]/95 text-center border-b border-blue-800"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <div className="flex flex-col space-y-3 py-4">
              {["Home", "Shows", "About", "Contact"].map((item) => (
                <Link
                  key={item}
                  href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                  onClick={() => setIsOpen(false)}
                  className="hover:text-[#60A5FA] transition text-lg"
                >
                  {item}
                </Link>
              ))}
              <button className="bg-[#3B82F6] text-white font-semibold px-5 py-2 rounded-md hover:bg-[#2563EB] transition w-1/2 mx-auto">
                LOGIN
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/*  Animated Search Overlay */}
      <AnimatePresence>
        {searchActive && (
          <motion.div
            className="fixed inset-0 bg-black/70 backdrop-blur-md flex justify-center items-center z-[999]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              ref={searchRef}
              className="bg-white p-6 rounded-xl w-[100%] max-w-lg text-center border border -black-700 relative"
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <button
                className="absolute top-4 right-4 text- hover:text-white"
                onClick={() => setSearchActive(false)}
              >
                <X className="w-5 h-5" />
              </button>

              <h2 className="text-lg font-semibold mb-4 text-black">
                Search for a Show or Venue
              </h2>

              <form onSubmit={handleSearch}>
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Type a show name..."
                  className="w-full px-4 py-3 rounded-md text-black outline-none"
                  autoFocus
                />
                <button
                  type="submit"
                  className="mt-4 w-full bg-[#3B82F6] text-white font-semibold py-2 rounded-md hover:bg-[#2563EB] transition"
                >
                  Search
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/*  Page Content */}
      <main className="flex-grow">{children}</main>
    </div>
  );
}
