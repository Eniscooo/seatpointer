"use client";
import Layout from "../components/layout";
import Image from "next/image";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Footer from "../components/Footer";
import { Users, MessageSquare, Ticket } from "lucide-react";
import "./globals.css";
import FAQSection from "../components/question";
// Data
const showsData = [
  { id: 1, title: "The Phantom of the Opera", image: "/phantom.jpg", location: "Majestic Theatre, NYC", date: "Nov 10 – Jan 30" },
  { id: 2, title: "Hamilton", image: "/hamilton.jpg", location: "Richard Rodgers Theatre, NYC", date: "Now Playing" },
  { id: 3, title: "The Lion King", image: "/lionking.jpg", location: "Minskoff Theatre, NYC", date: "Ongoing" },
  { id: 4, title: "Wicked", image: "/wicked.jpg", location: "Gershwin Theatre, NYC", date: "Ongoing" },
  { id: 5, title: "Chicago", image: "/chicago.jpg", location: "Ambassador Theatre, NYC", date: "Ongoing" },
  { id: 6, title: "Aladdin", image: "/aladdin.jpg", location: "New Amsterdam Theatre, NYC", date: "Ongoing" },
  { id: 7, title: "MJ The Musical", image: "/mj.jpg", location: "Neil Simon Theatre, NYC", date: "Now Playing" },
  { id: 8, title: "Book of Mormon", image: "/mormon.jpg", location: "Eugene O’Neill Theatre, NYC", date: "Now Playing" },
];

const tonyShows = [
  {
    id: 1,
    title: "Wicked",
    location: "Richard Rodgers Theatre, NYC",
    date: "Oct 30, 2025",
    image: "/Wicked.jpg",
  },
  {
    id: 2,
    title: "MJ The Musical",
    location: "Minskoff Theatre, NYC",
    date: "Nov 2, 2025",
    image: "/mj.jpg",
  },
  {
    id: 3,
    title: "Mammma Mia",
    location: "Gershwin Theatre, NYC",
    date: "Nov 8, 2025",
    image: "/Mamma.jpg",
  },
];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredShows, setFilteredShows] = useState(showsData);
  const [page, setPage] = useState(0);
  const showsPerPage = 3;
  
  const [text, setText] = useState("");
  const word = "Broadway";
  const speed = 150;
  const delayBetweenLoops = 1000;

  useEffect(() => {
    let i = 0;
    let isDeleting = false;

    const type = () => {
      if (!isDeleting && i <= word.length) {
        setText(word.slice(0, i));
        i++;
      } else if (isDeleting && i >= 0) {
        setText(word.slice(0, i));
        i--;
      }

      if (i === word.length + 1) {
        isDeleting = true;
        setTimeout(type, delayBetweenLoops);
        return;
      } else if (i === -1) {
        isDeleting = false;
        i = 0;
      }

      setTimeout(type, isDeleting ? speed / 2 : speed);
    };

    type();
  }, []);


  // 🔍 Search functionality
  useEffect(() => {
    const handleSearchEvent = (e) => {
      const query = e.detail.toLowerCase();
      setSearchQuery(query);
      const filtered = showsData.filter((show) =>
        show.title.toLowerCase().includes(query)
      );
      setFilteredShows(filtered);
      setPage(0);
    };
    window.addEventListener("search-shows", handleSearchEvent);
    return () => window.removeEventListener("search-shows", handleSearchEvent);
  }, []);

  const start = page * showsPerPage;
  const paginatedShows = filteredShows.slice(start, start + showsPerPage);

  const nextPage = () => {
    if (start + showsPerPage < filteredShows.length) setPage(page + 1);
  };
  const prevPage = () => {
    if (page > 0) setPage(page - 1);
  };

  return (
    <Layout>
      {/*  HERO SECTION */}
  <section
  className="
    relative flex flex-col justify-center items-center text-center 
    bg-cover bg-center 
    
    h-[70vh] sm:h-[80vh] md:h-[85vh] lg:h-[95vh] xl:h-[85vh]
  "
  style={{ backgroundImage: "url('/blue.jpg')" }}
>


  {/* Dark overlay for contrast */}
  <div className="absolute inset-0 bg-black/60" />

  {/* Hero content */}
  <div className="relative z-10 px-4 sm:px-6 lg:px-8 max-w-4xl">
    <motion.h1
      className="text-3xl sm:text-5xl md:text-7xl font-bold mb-4 text-white leading-tight"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >
      Experience the Magic of{" "}
      <span className="text-white-400 font-['Bricolage_Grotesque']">
        {text}
       <span className="animate-blink">|</span>
     </span>
   </motion.h1>

    <motion.p
      className="text-sm sm:text-lg md:text-xl text-gray-200 mb-10 sm:mb-12 px-2"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.3 }}
    >
      Book tickets for the world’s most unforgettable shows.
    </motion.p>

    {/* Floating stats */}
    <div className="flex flex-wrap justify-center items-center gap-10 sm:gap-16 md:gap-24 lg:gap-32">
            <Stat icon={<Users className="text-white w-10 h-10 sm:w-12 sm:h-12 mb-2" />} label="Members" value="300,000+" />
            <Stat icon={<MessageSquare className="text-white w-10 h-10 sm:w-12 sm:h-12 mb-2" />} label="Reviews" value="600,000+" />
            <Stat icon={<Ticket className="text-white w-10 h-10 sm:w-12 sm:h-12 mb-2" />} label="Shows" value="5,000+" />
          </div>
        </div>
</section>

<div className="bg-url[('/back.jpg')] bg-cover bg-center h-full w-full"
>
 {/*  BUYER'S GUARANTEE */}
      <section className=" text-black py-12 sm:py-10 px-6 sm:px-15 text-center">
        <div className="max-w-5xl mx-auto">
          <p className="text-base sm:text-lg leading-relaxed font-['Bricolage_Grotesque']">
            At <span className="font-semibold text-[#3B82F6]">Seatpointer</span>, we guarantee
            the authenticity and validity of all tickets purchased through our
            platform. Your ticket purchase is protected by secure transactions,
            and our customer support team is available to assist before, during,
            and after your event.
          </p>
        </div>
      </section>

      {/*  POPULAR SHOWS */}
      <section className=" text-black py-12 sm:py-9 px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-center sm:text-left">
              {searchQuery
                ? `Search Results for "${searchQuery}"`
                : "Popular Broadway Shows"}
            </h2>

            <div className="flex gap-3 justify-center sm:justify-end">
              <button
                onClick={prevPage}
                disabled={page === 0}
                className={`p-2 rounded-full border border-gray-400 transition ${
                  page === 0
                    ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                    : "bg-black text-white hover:bg-blue-700"
                }`}
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextPage}
                disabled={start + showsPerPage >= filteredShows.length}
                className={`p-2 rounded-full border border-gray-400 transition ${
                  start + showsPerPage >= filteredShows.length
                    ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                    : "bg-black text-white hover:bg-blue-700"
                }`}
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* SHOWS GRID */}
          {paginatedShows.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto px-6">
              {paginatedShows.map((show) => (
                <div
                  key={show.id}
                  className="bg-gray-100 text-black rounded-xl overflow-hidden shadow-lg hover:scale-[1.02] transition-transform duration-300 flex flex-col"
                >
                  <div className="flex flex-col lg:flex-row h-full min-h-[300px] lg:min-h-[260px]">
                    <div className="relative w-full lg:w-[55%] h-44 lg:h-auto">
                      <Image src={show.image} alt={show.title} fill className="object-cover" />
                    </div>
                    <div className="flex flex-col justify-center w-full lg:w-[45%] p-4">
                      <h3 className="text-lg font-semibold mb-1">{show.title}</h3>
                      <p className="text-gray-700 text-sm mb-1">📍 {show.location}</p>
                      <p className="text-gray-600 text-xs mb-3">📅 {show.date}</p>
                      <p className="text-gray-700 text-sm leading-relaxed">
                        Experience the wonder of{" "}
                        <span className="font-semibold">{show.title}</span> — a Broadway classic.
                      </p>
                    </div>
                  </div>
                  <button className="relative mt-auto w-full bg-black text-white py-3 rounded-b-3xl font-semibold hover:bg-blue-700 transition">
                    <span
          className="absolute inset-0 z-0 animate-glimmer 
          bg-gradient-to-r from-transparent via-white/50 to-transparent"
        />
                    Buy Tickets
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-400 mt-8">No shows found matching your search.</p>
          )}
        </div>
      </section>

      {/*  TONY AWARDS SECTION */}
      <section className=" text-black py-16 px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-left">Tony Awards</h2>
        {tonyShows.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto px-6">
            {tonyShows.map((show) => (
              <div
                key={show.id}
                className="bg-gray-100 text-black rounded-xl overflow-hidden shadow-lg hover:scale-[1.02] transition-transform duration-300 flex flex-col"
              >
                <div className="flex flex-col lg:flex-row h-full min-h-[300px] lg:min-h-[260px]">
                  <div className="relative w-full lg:w-[55%] h-44 lg:h-auto">
                    <Image src={show.image} alt={show.title} fill className="object-cover" />
                  </div>
                  <div className="flex flex-col justify-center w-full lg:w-[45%] p-4">
                    <h3 className="text-lg font-semibold mb-1">{show.title}</h3>
                    <p className="text-gray-700 text-sm mb-1">📍 {show.location}</p>
                    <p className="text-gray-600 text-xs mb-3">📅 {show.date}</p>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      Celebrating excellence in Broadway theatre —{" "}
                      <span className="font-semibold">{show.title}</span>.
                    </p>
                  </div>
                </div>
                <button className="relative mt-auto w-full bg-black text-white py-3 rounded-b-3xl font-semibold hover:bg-blue-700 transition">
                    <span
          className="absolute inset-0 z-0 animate-glimmer 
          bg-gradient-to-r from-transparent via-white/50 to-transparent"
        />
                    Buy Tickets
                  </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-400 mt-8">
            No Tony Award shows available at the moment.
          </p>
        )}
        </div>
      </section>

      {/*DISCOUNTS SECTION */}
      <section className=" text-black py-16 px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* LEFT SIDE — Recently Added Discounts */}
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-6 flex items-center gap-2">
              Recently Added Discounts <span className="text-blue-600 text-3xl">›</span>
            </h2>
            <div className="space-y-5">
              {[
                { title: "Chicago", price: "$33.60", image: "/chicago.jpg" },
                { title: "Hell's Kitchen", price: "$59", image: "/hell.jpg" },
                { title: "Rag Time", price: "$44.50", image: "/Ragtime.jpg" },
              ].map((item, i) => (
                <DiscountCard key={i} {...item} />
              ))}
            </div>
          </div>

          {/* RIGHT SIDE — Discounts Expiring Soon */}
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-6 flex items-center gap-2">
              Discounts Expiring Soon <span className="text-blue-600 text-3xl">›</span>
            </h2>
            <div className="space-y-5">
              {[
                { title: "Chicago", price: "$33.60", image: "/chicago.jpg" },
                { title: "Hell's Kitchen", price: "$59", image: "/hell.jpg" },
                { title: "Rag Time", price: "$44.50", image: "/Ragtime.jpg" },
              ].map((item, i) => (
                <DiscountCard key={i} {...item} />
              ))}
            </div>
          </div>
        </div>
      </section>
</div>
<FAQSection />

     

      <Footer />
    </Layout>
  );
}
function Stat({ icon, label, value }) {
  return (
    <div className="flex flex-col items-center text-center">
      {icon}
      <div className="text-white text-lg sm:text-2xl font-semibold">{value}</div>
      <div className="text-gray-300 text-xs sm:text-sm mt-1">{label}</div>
    </div>
  );
}

// Reusable Discount Card Component
function DiscountCard({ title, price, image }) {
  return (
    <div className="flex gap-4 bg-gray-50 rounded-xl p-4 shadow-sm hover:shadow-md transition">
      <div className="relative w-20 h-28 flex-shrink-0">
        <Image src={image} alt={title} fill className="object-cover rounded-md" />
      </div>
      <div className="flex flex-col justify-between">
        <div>
          <h3 className="font-bold text-blue-700 text-sm md:text-base">{title}</h3>
          <p className="text-sm mt-1">Tickets just {price}</p>
        </div>
        <div className="flex items-center gap-2 mt-2 flex-wrap">
          <span className="text-xs bg-orange-200 text-orange-800 font-semibold px-2 py-0.5 rounded">
            EXPIRING
          </span>
          <span className="text-xs bg-yellow-200 text-yellow-800 font-semibold px-2 py-0.5 rounded">
            PICK YOUR SEATS
          </span>
          <span className="text-blue-600 text-sm font-semibold flex items-center gap-1 cursor-pointer hover:underline">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-4 h-4"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h11M9 21V3m12 8l-4-4m0 8l4-4" />
            </svg>
            Discount
          </span>
        </div>
      </div>
    </div>
    
  );
}
