
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Expand,
  Camera,
  Images,
} from "lucide-react";

type GalleryPhoto = {
  number: number;
  src: string;
};

type GalleryEvent = {
  title: string;
  subtitle: string;
  photos: GalleryPhoto[];
};

const createPhotos = (numbers: number[]): GalleryPhoto[] =>
  numbers.map((number) => ({
    number,
    src: `/gallery/${String(number).padStart(2, "0")}.jpg`,
  }));

const events: GalleryEvent[] = [
  {
    title: "Nutrition Week",
    subtitle: "Learning healthy habits through fun and discovery.",
    photos: createPhotos([1, 2, 3]),
  },
  {
    title: "Rainbow Week",
    subtitle: "A colourful celebration of creativity and learning.",
    photos: createPhotos([4, 35, 36]),
  },
  {
    title: "Kanakadasa Jayanti",
    subtitle: "Remembering our culture, heritage and great personalities.",
    photos: createPhotos([5, 6, 7]),
  },
  {
    title: "Parents' Rangoli Competition",
    subtitle:
      "Celebrating creativity and the wonderful involvement of parents.",
    photos: createPhotos([8, 9, 10, 11, 12, 13, 14, 15]),
  },
  {
    title: "Science Exhibition",
    subtitle:
      "Curiosity, imagination and little minds exploring big ideas.",
    photos: createPhotos([
      16, 17, 18, 19, 20, 21, 22, 23,
      24, 25, 26, 27, 28, 29, 30, 31,
    ]),
  },
  {
    title: "Food Activities",
    subtitle: "Discovering food, flavours and learning through activities.",
    photos: createPhotos([32, 33]),
  },
  {
    title: "Birthday Celebrations",
    subtitle: "Making little moments and happy memories together.",
    photos: createPhotos([34, 39]),
  },
  {
    title: "Kannada Rajyotsava",
    subtitle:
      "Celebrating the language, culture and spirit of Karnataka.",
    photos: createPhotos([37, 38, 41, 42, 43, 44, 45, 46]),
  },
  {
    title: "Fancy Dress",
    subtitle: "Confidence, expression and imagination on display.",
    photos: createPhotos([47, 48, 49, 50, 51, 52, 53, 54]),
  },
  {
    title: "Dandiya Celebration",
    subtitle: "A joyful celebration filled with rhythm, colour and dance.",
    photos: createPhotos([55, 56, 57, 58, 59, 60]),
  },
];

const allPhotos = events.flatMap((event) =>
  event.photos.map((photo) => ({
    ...photo,
    eventTitle: event.title,
  }))
);

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visibleEvents =
    activeFilter === "All"
      ? events
      : events.filter((event) => event.title === activeFilter);

  const selectedPhoto =
    selectedIndex !== null ? allPhotos[selectedIndex] : null;

  const openPhoto = (src: string) => {
    const index = allPhotos.findIndex((photo) => photo.src === src);
    if (index !== -1) setSelectedIndex(index);
  };

  const showNext = () => {
    setSelectedIndex((current) =>
      current === null ? null : (current + 1) % allPhotos.length
    );
  };

  const showPrevious = () => {
    setSelectedIndex((current) =>
      current === null
        ? null
        : (current - 1 + allPhotos.length) % allPhotos.length
    );
  };

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-[#F7F9FD] py-20 md:py-28"
    >
      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#FFD447]/15 blur-3xl" />
      <div className="pointer-events-none absolute -left-40 bottom-20 h-96 w-96 rounded-full bg-[#2455B5]/10 blur-3xl" />

      <div className="container relative mx-auto px-5 md:px-8">
        {/* Gallery heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-12 max-w-3xl text-center"
        >
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#FFF0A8] px-5 py-2 text-sm font-bold uppercase tracking-[0.15em] text-[#142D79]">
            <Camera size={16} />
            Moments at Koustubha
          </span>

          <h2 className="mb-5 text-4xl font-extrabold leading-tight text-[#142D79] md:text-5xl lg:text-6xl">
            Little Moments,
            <span className="block text-[#2455B5]">
              Beautiful Memories.
            </span>
          </h2>

          <p className="mx-auto max-w-2xl text-base leading-8 text-[#52617D] md:text-lg">
            Every celebration, activity and little achievement becomes a
            memory worth keeping. Take a glimpse into life at Koustubha Kids
            Zone.
          </p>

          <div className="mt-7 flex items-center justify-center gap-3 text-sm font-semibold text-[#2455B5]">
            <Images size={19} />
            {allPhotos.length} photographs
            <span className="h-1 w-1 rounded-full bg-[#D7A900]" />
            {events.length} event collections
          </div>
        </motion.div>

        {/* Category filters */}
        <div className="mb-14 flex flex-wrap justify-center gap-2.5">
          {["All", ...events.map((event) => event.title)].map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full border px-4 py-2.5 text-sm font-semibold transition-all duration-300 md:px-5 ${
                activeFilter === filter
                  ? "border-[#142D79] bg-[#142D79] text-white shadow-lg shadow-blue-900/15"
                  : "border-[#DCE3F0] bg-white text-[#34466B] hover:border-[#2455B5] hover:text-[#2455B5]"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Event collections */}
        <div className="space-y-20 md:space-y-24">
          {visibleEvents.map((event, eventIndex) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.55 }}
            >
              {/* Event title */}
              <div className="mb-7 flex flex-col gap-3 border-b border-[#DCE3F0] pb-5 md:flex-row md:items-end md:justify-between">
                <div>
                  <span className="mb-2 block text-xs font-bold uppercase tracking-[0.2em] text-[#B18B00]">
                    Event Collection{" "}
                    {String(events.indexOf(event) + 1).padStart(2, "0")}
                  </span>

                  <h3 className="text-2xl font-extrabold text-[#142D79] md:text-3xl">
                    {event.title}
                  </h3>

                  <p className="mt-2 max-w-2xl text-sm leading-7 text-[#64718A] md:text-base">
                    {event.subtitle}
                  </p>
                </div>

                <span className="w-fit rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#2455B5] shadow-sm">
                  {event.photos.length} Photos
                </span>
              </div>

              {/* Photo grid */}
              <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
                {event.photos.map((photo, photoIndex) => {
                  const featured =
                    photoIndex === 0 && event.photos.length >= 3;

                  return (
                    <motion.button
                      key={photo.number}
                      type="button"
                      onClick={() => openPhoto(photo.src)}
                      whileHover={{ y: -5 }}
                      transition={{ duration: 0.25 }}
                      className={`group relative overflow-hidden rounded-2xl bg-black p-2 text-left shadow-[0_8px_25px_rgba(0,0,0,0.22)] ring-1 ring-black transition-all duration-300 hover:shadow-[0_18px_40px_rgba(0,0,0,0.35)] ${
                        featured ? "col-span-2 row-span-2" : ""
                      }`}
                    >
                      <div
                        className={`relative overflow-hidden rounded-xl bg-black ${
                          featured
                            ? "aspect-[1.45/1] md:aspect-[1.15/1]"
                            : "aspect-[1/1] md:aspect-[1.08/1]"
                        }`}
                      >
                        <img
                          src={photo.src}
                          alt={`${event.title} - photograph ${photo.number}`}
                          loading="lazy"
                          className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-[1.04]"
                        />

                        {/* Hover overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#091A43]/65 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                        <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-[#142D79] shadow-sm">
                          {event.title}
                        </span>

                        <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#142D79] opacity-0 shadow-md transition-all duration-300 group-hover:opacity-100">
                          <Expand size={16} />
                        </span>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Fullscreen photo viewer */}
      <AnimatePresence>
        {selectedPhoto && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#07132F]/95 p-4 backdrop-blur-md md:p-8"
            onClick={() => setSelectedIndex(null)}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close image viewer"
              className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
            >
              <X size={24} />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrevious();
              }}
              aria-label="Previous photograph"
              className="absolute left-3 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 md:left-8 md:h-14 md:w-14"
            >
              <ChevronLeft size={30} />
            </button>

            <motion.div
              key={selectedPhoto.src}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              className="flex max-h-[88vh] w-full max-w-5xl flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="rounded-2xl bg-black p-2 shadow-2xl">
                <img
                  src={selectedPhoto.src}
                  alt={`${selectedPhoto.eventTitle} photograph`}
                  className="max-h-[76vh] max-w-full rounded-xl object-contain"
                />
              </div>

              <div className="mt-5 text-center">
                <h3 className="text-lg font-bold text-white md:text-xl">
                  {selectedPhoto.eventTitle}
                </h3>

                <p className="mt-1 text-sm text-white/60">
                  Photograph {selectedPhoto.number} · {selectedIndex + 1} of{" "}
                  {allPhotos.length}
                </p>
              </div>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next photograph"
              className="absolute right-3 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 md:right-8 md:h-14 md:w-14"
            >
              <ChevronRight size={30} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
