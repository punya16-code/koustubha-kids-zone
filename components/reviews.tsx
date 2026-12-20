
"use client";

import { FaGoogle } from "react-icons/fa";
import { Star, MessageCircle } from "lucide-react";

const googleReviewsUrl =
  "https://maps.app.goo.gl/TJKB74MajBdic35GA";

export default function Reviews() {
  return (
    <section
      id="reviews"
      className="relative overflow-hidden bg-white py-20 md:py-28"
    >
      <div className="container relative mx-auto px-5 md:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#FFF0A8] px-5 py-2 text-sm font-bold uppercase tracking-widest text-[#142D79]">
            <Star size={16} />
            Parent Feedback
          </span>

          <h2 className="mt-5 text-4xl font-extrabold leading-tight text-[#142D79] md:text-5xl">
            Loved by Families,
            <span className="block text-[#2455B5]">
              Trusted by Parents.
            </span>
          </h2>

          <p className="mt-5 text-base leading-8 text-[#52617D] md:text-lg">
            Your feedback means a lot to us. Discover what families
            have shared about their experience with Koustubha Kids Zone.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-3xl rounded-3xl border border-[#E1E7F1] bg-[#F7F9FD] p-8 text-center shadow-[0_12px_40px_rgba(20,45,121,0.08)] md:p-12">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-[#2455B5] shadow-sm">
            <FaGoogle size={32} />
          </div>

          <h3 className="mt-6 text-2xl font-extrabold text-[#142D79] md:text-3xl">
            Your Experience Matters!
          </h3>

          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-[#52617D]">
            Read feedback shared by parents on Google or leave
            a review to help other families discover us.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href={googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#142D79] px-7 py-4 font-extrabold !text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#2455B5]"
            >
              <MessageCircle size={20} />
              Read Google Reviews
            </a>

            <a
              href={googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#FFD447] px-7 py-4 font-extrabold text-[#142D79] shadow-lg transition hover:-translate-y-1 hover:bg-white"
            >
              <Star size={20} />
              Rate us on Google
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
