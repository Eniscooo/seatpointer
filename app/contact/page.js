export default function Contact() {
  return (
    <div className="max-w-3xl mx-auto py-16 px-6 text-center">
      <h1 className="text-4xl font-bold text-[#D4AF37] mb-6">Contact Us</h1>
      <p className="text-gray-300 mb-8">We’d love to hear from you! Fill out the form below:</p>

      <form className="space-y-4 max-w-md mx-auto">
        <input type="text" placeholder="Your Name" className="w-full p-3 rounded-md text-black" />
        <input type="email" placeholder="Your Email" className="w-full p-3 rounded-md text-black" />
        <textarea placeholder="Your Message" className="w-full p-3 rounded-md text-black h-32" />
        <button className="bg-[#D4AF37] text-black w-full py-3 font-semibold rounded-md hover:bg-yellow-500">
          Send Message
        </button>
      </form>
    </div>
  );
}
