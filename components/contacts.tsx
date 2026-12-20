
"use client";

import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaWhatsapp,
} from "react-icons/fa";

import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ExternalLink,
  Navigation,
} from "lucide-react";

const socialLinks = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/share/1EYmxo4fhM/",
    icon: FaFacebookF,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/koustubha_kids_zone?dmpr=eHp2bXgxY3g4Zngw",
    icon: FaInstagram,
  },
  {
    name: "YouTube",
    href: "https://youtube.com/@koustubhakidszoneyogakendr8211?si=QpNhprk_l_BUTC2J",
    icon: FaYoutube,
  },
];

const address =
  "#320, 6th Main, Vijayanagar, Beside Manasa Hospital, Opp. J.P. Park, Bengaluru - 560040";

const mapUrl =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(address);

const kidsWhatsappUrl = "https://wa.me/919035601444";
const yogaWhatsappUrl = "https://wa.me/919740905510";

const whatsappButtonClass =
  "mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-[#168A45] px-5 py-4 text-base font-bold !text-white shadow-lg shadow-green-900/15 transition hover:-translate-y-1 hover:bg-[#116F37] [&_svg]:text-white";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#F7F9FD] py-20 md:py-28"
    >
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#FFD447]/20 blur-3xl" />

      <div className="container relative mx-auto px-5 md:px-8">
        {/* Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#FFF0A8] px-5 py-2 text-sm font-bold uppercase tracking-widest text-[#142D79]">
            <MapPin size={16} />
            Get in Touch
          </span>

          <h2 className="mt-5 text-4xl font-extrabold leading-tight text-[#142D79] md:text-5xl lg:text-6xl">
            We'd Love to
            <span className="block text-[#2455B5]">
              Hear From You.
            </span>
          </h2>

          <p className="mt-5 text-base leading-8 text-[#52617D] md:text-lg">
            Have questions about admissions, programmes or yoga classes?
            Reach out to our team. We'd be happy to help.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Koustubha Kids Zone */}
          <div className="rounded-3xl border border-[#E1E7F1] bg-white p-7 shadow-[0_12px_40px_rgba(20,45,121,0.08)] md:p-9">
            <div className="mb-6 flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#142D79] text-white">
                <Phone size={27} />
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#B18B00]">
                  Contact Us
                </p>
                <h3 className="text-2xl font-extrabold text-[#142D79]">
                  Koustubha Kids Zone
                </h3>
              </div>
            </div>

            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <Phone className="shrink-0 text-[#2455B5]" size={21} />
                <a
                  href="tel:9900145510"
                  className="text-lg font-semibold text-[#2455B5] hover:underline"
                >
                  +91 99001 45510
                </a>
              </div>

              <div className="flex items-center gap-4">
                <Phone className="shrink-0 text-[#2455B5]" size={21} />
                <a
                  href="tel:9035601444"
                  className="text-lg font-semibold text-[#2455B5] hover:underline"
                >
                  +91 90356 01444
                </a>
              </div>

              <div className="flex items-center gap-4">
                <Mail className="shrink-0 text-[#2455B5]" size={21} />
                <a
                  href="mailto:koustubhakidszone@gmail.com"
                  className="break-all font-medium text-[#34466B] hover:text-[#2455B5]"
                >
                  koustubhakidszone@gmail.com
                </a>
              </div>
            </div>

            <a
              href={kidsWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={whatsappButtonClass}
            >
              <FaWhatsapp size={25} />
              Chat with Us on WhatsApp
            </a>
          </div>

          {/* Koustubha Yoga Kendra */}
          <div className="rounded-3xl border border-[#E1E7F1] bg-white p-7 shadow-[0_12px_40px_rgba(20,45,121,0.08)] md:p-9">
            <div className="mb-6 flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#2455B5] text-white">
                <Clock size={27} />
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#B18B00]">
                  Wellness & Fitness
                </p>
                <h3 className="text-2xl font-extrabold text-[#142D79]">
                  Koustubha Yoga Kendra
                </h3>
              </div>
            </div>

            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <Phone className="shrink-0 text-[#2455B5]" size={21} />
                <a
                  href="tel:9740905510"
                  className="text-lg font-semibold text-[#2455B5] hover:underline"
                >
                  +91 97409 05510
                </a>
              </div>

              <div className="flex items-center gap-4">
                <Phone className="shrink-0 text-[#2455B5]" size={21} />
                <a
                  href="tel:08023309393"
                  className="text-lg font-semibold text-[#2455B5] hover:underline"
                >
                  080-23309393
                </a>
              </div>

              <div className="rounded-2xl bg-[#F1F5FC] p-5">
                <p className="mb-2 font-bold text-[#142D79]">
                  Yoga Session Timings
                </p>

                <p className="text-sm leading-7 text-[#34466B]">
                  5:30 AM – 11:30 AM
                  <br />
                  3:00 PM – 8:30 PM
                </p>

                <p className="mt-2 text-xs text-[#64718A]">
                  Timings as printed in the brochure.
                </p>
              </div>
            </div>

            <a
              href={yogaWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={whatsappButtonClass}
            >
              <FaWhatsapp size={25} />
              Chat with Us on WhatsApp
            </a>
          </div>
        </div>

        {/* Address and Map */}
        <div className="mt-8 grid overflow-hidden rounded-3xl border border-[#E1E7F1] bg-white shadow-[0_12px_40px_rgba(20,45,121,0.08)] lg:grid-cols-2">
          <div className="flex flex-col justify-center p-7 md:p-10">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF0A8] text-[#142D79]">
              <MapPin size={28} />
            </div>

            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-[#B18B00]">
              Visit Our Campus
            </p>

            <h3 className="text-2xl font-extrabold text-[#142D79] md:text-3xl">
              Find Us Here
            </h3>

            <p className="mt-5 text-base leading-8 text-[#52617D]">
              #320, 6th Main,
              <br />
              Vijayanagar, Beside Manasa Hospital,
              <br />
              Opposite J.P. Park,
              <br />
              Bengaluru – 560040.
            </p>

            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex w-fit items-center gap-3 rounded-xl bg-[#142D79] px-6 py-4 font-bold !text-white shadow-md transition hover:-translate-y-1 hover:bg-[#2455B5] [&_svg]:text-white"
            >
              <Navigation size={20} />
              Get Directions
              <ExternalLink size={16} />
            </a>
          </div>

          <div className="min-h-[350px] bg-[#E8EDF5] lg:min-h-[430px]">
            <iframe
              title="Koustubha Kids Zone and Yoga Kendra location"
              src="https://maps.google.com/maps?q=%23320%2C%206th%20Main%2C%20Vijayanagar%2C%20Bengaluru%20560040&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "350px" }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>

        {/* Social Media */}
        <div className="mt-14 text-center">
          <h3 className="text-2xl font-extrabold text-[#142D79] md:text-3xl">
            Stay Connected With Us
          </h3>

          <p className="mt-3 text-base text-[#64718A]">
            Follow our activities, celebrations and updates.
          </p>

          <div className="mt-7 flex justify-center gap-5">
            {socialLinks.map(({ name, href, icon: Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit our ${name} page`}
                title={name}
                className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#142D79] bg-[#142D79] text-white shadow-[0_7px_20px_rgba(20,45,121,0.28)] transition-all duration-300 hover:-translate-y-2 hover:border-[#FFD447] hover:bg-[#FFD447] hover:text-[#142D79]"
              >
                <Icon size={31} className="text-white" />
              </a>
            ))}
          </div>
        </div>

        {/* Admissions CTA */}
        <div className="mt-14 rounded-3xl bg-[#142D79] px-7 py-10 text-center shadow-xl md:px-12">
          <h3 className="text-2xl font-extrabold text-white md:text-3xl">
            Let's Begin Your Child's Journey!
          </h3>

          <p className="mx-auto mt-3 max-w-2xl text-base leading-7 text-white/85">
            Connect with Koustubha Kids Zone to know more about admissions,
            programmes and activities.
          </p>

          <a
            href={kidsWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-3 rounded-xl bg-[#FFD447] px-7 py-4 font-extrabold text-[#142D79] shadow-lg transition hover:-translate-y-1 hover:bg-white"
          >
            <FaWhatsapp size={23} />
            Enquire on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
