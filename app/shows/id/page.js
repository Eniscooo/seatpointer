import Image from "next/image";
import Link from "next/link";

const shows = [
  {
    id: 1,
    title: "The Phantom of the Opera",
    image: "/shows/phantom.jpg",
    location: "Majestic Theatre, NYC",
    date: "Nov 10 – Jan 30",
    description: "A haunting musical that has captivated audiences for decades.",
  },
  {
    id: 2,
    title: "Hamilton",
    image: "/shows/hamilton.jpg",
    location: "Richard Rodgers Theatre, NYC",
    date: "Now Playing",
    description: "Lin-Manuel Miranda’s groundbreaking musical about America’s founding father.",
  },
  {
    id: 3,
    title: "The Lion King",
    image: "/shows/lionking.jpg",
    location: "Minskoff Theatre, NYC",
    date: "Ongoing",
    description: "Disney’s award-winning spectacle of color, music, and magic.",
  },
];

export default function ShowDetails({ params }) {
  const show = shows.find((s) => s.id === Number(params.id));
  if (!show) return <div className="text-center mt-10">Show not found.</div>;

  return (
    <div className="max-w-4xl mx-auto py-16 px-6 text-center">
      <Image src={show.image} alt={show.title} width={800} height={500} className="rounded-xl mx-auto" />
      <h1 className="text-4xl font-bold mt-6">{show.title}</h1>
      <p className="text-gray-400">{show.location}</p>
      <p className="text-sm text-gray-500 mb-4">{show.date}</p>
      <p className="text-lg mb-6">{show.description}</p>
      <button className="bg-[#D4AF37] text-black px-6 py-3 rounded-md font-semibold hover:bg-yellow-400">
        Book Tickets
      </button>
      <Link href="/shows" className="block mt-6 text-[#D4AF37] hover:underline">← Back to Shows</Link>
    </div>
  );
}
