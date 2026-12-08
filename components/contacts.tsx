
import {
  MapPin,
  Phone,
  Mail,
  ArrowUpRight,
  Star,
} from "lucide-react";

const reviews = [
  "My grand daughter is studying here, good and dedicated program they have adopted.",
  "Best education great school.",
  "Best Preschool.",
  "Superb place to fun based learning for kids.",
];

export default function Contact() {
  return (
    <>
      <section id="contact" className="bg-white py-20 sm:py-24">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            {/* CONTACT INTRO */}
            <div>
              <p className="section-label">Get in Touch</p>

              <h2 className="mt-5 text-4xl font-black leading-tight text-[#192F78] sm:text-5xl">
                Let's begin your
                <br />
                child's journey.
              </h2>

              <p className="mt-6 max-w-lg text-[17px] leading-8 text-[#526078] sm:text-lg">
                Have questions about our programmes or admissions? We would
                be happy to hear from you. Get in touch with the Koustubha
                team.
              </p>

              <div className="mt-9 space-y-7">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Koustubha+Kids+Zone+320+6th+Main+Vijayanagar+Bengaluru"
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-start gap-5"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#EEF2FC] text-[#2455B5]">
                    <MapPin size={23} />
                  </span>
                  <span>
                    <span className="block text-base font-extrabold text-[#192F78]">
                      Visit Us
                    </span>
                    <span className="mt-1 block text-[16px] leading-7 text-[#526078]">
                      #320, 6th Main, Vijayanagar,
                      <br />
                      Bengaluru – 560040
                    </span>
                    <span className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-[#2455B5]">
                      View on Google Maps <ArrowUpRight size={15} />
                    </span>
                  </span>
                </a>

                <a href="tel:+919900145510" className="flex items-start gap-5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#EEF2FC] text-[#2455B5]">
                    <Phone size={22} />
                  </span>
                  <span>
                    <span className="block text-base font-extrabold text-[#192F78]">
                      Call Us
                    </span>
                    <span className="mt-1 block text-[16px] leading-7 text-[#526078]">
                      99001 45510
                    </span>
                    <span className="block text-[16px] leading-7 text-[#526078]">
                      90356 01444
                    </span>
                  </span>
                </a>

                <a
                  href="mailto:koustubhakidszone@gmail.com"
                  className="flex items-start gap-5"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#EEF2FC] text-[#2455B5]">
                    <Mail size={22} />
                  </span>
                  <span>
                    <span className="block text-base font-extrabold text-[#192F78]">
                      Email Us
                    </span>
                    <span className="mt-1 block break-all text-[16px] leading-7 text-[#526078]">
                      koustubhakidszone@gmail.com
                    </span>
                  </span>
                </a>
              </div>
            </div>

            {/* REVIEWS */}
            <div id="reviews" className="rounded-2xl bg-[#F7F8FC] p-7 sm:p-10">
              <p className="section-label">Parent Experiences</p>

              <h3 className="mt-4 text-3xl font-black leading-tight text-[#192F78] sm:text-4xl">
                Words that mean a lot.
              </h3>

              <p className="mt-4 text-[16px] leading-7 text-[#526078]">
                A few words shared by families about their experience with
                Koustubha.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {reviews.map((review, index) => (
                  <article
                    key={index}
                    className="rounded-xl border border-[#E3E8F1] bg-white p-6"
                  >
                    <div className="flex gap-1 text-[#D6A900]" aria-label="5 out of 5 stars">
                      {Array.from({ length: 5 }).map((_, starIndex) => (
                        <Star
                          key={starIndex}
                          size={17}
                          fill="currentColor"
                          strokeWidth={1.5}
                        />
                      ))}
                    </div>

                    <p className="mt-4 text-[16px] font-medium leading-7 text-[#34435D]">
                      “{review}”
                    </p>
                  </article>
                ))}
              </div>

              <div className="mt-8 flex justify-center">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Koustubha+Kids+Zone+Vijayanagar+Bengaluru"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[52px] items-center justify-center gap-3 rounded-lg bg-[#192F78] px-7 py-3 text-[15px] font-extrabold text-white transition hover:bg-[#285BB5]"
                >
                  Rate Us on Google
                  <ArrowUpRight size={18} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#14275F] py-9 text-white">
        <div className="container flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
          <div>
            <p className="text-xl font-black tracking-wide">
              KOUSTUBHA
            </p>
            <p className="mt-1 text-sm font-semibold tracking-[3px] text-[#FFD447]">
              KIDS ZONE & YOGA KENDRA
            </p>
          </div>

          <p className="text-sm font-medium text-white/80">
            © 2026 Koustubha Kids Zone. All rights reserved.
          </p>

          <a
            href="#home"
            className="text-sm font-bold text-[#FFD447] transition hover:text-white"
          >
            Back to Top ↑
          </a>
        </div>
      </footer>
    </>
  );
}