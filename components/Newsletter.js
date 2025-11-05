"use client";

export default function Newsletter() {
  return (
    <div className="z-40 absolute w-full max-w-3xl px-6 ">
      <div className="mx-auto bg-white rounded-2xl shadow-4xl border-2 border-gray-100 p-6 sm:p-8 text-center">
        <p className="text-sm text-blue-600 font-semibold tracking-wider mb-1">
          SUBSCRIBE TO SEATPOINTER
        </p>
        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">
          Get Exclusive Broadway Updates
        </h3>

        <form className="flex flex-col sm:flex-row gap-3 justify-center items-center">
          <input
            type="email"
            placeholder="Your email address"
            className="w-full sm:w-[60%] px-4 py-3 rounded-full border border-gray-200 focus:outline-none"
          />
          <button
            type="submit"
            className="px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold"
          >
            Subscribe
          </button>
        </form>

        <p className="mt-3 text-xs text-gray-500">
          We respect your privacy — no spam, ever.
        </p>
      </div>
    </div>
  );
}
