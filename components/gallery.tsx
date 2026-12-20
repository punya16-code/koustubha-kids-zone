
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const photos = Array.from({ length: 60 }, (_, i) => i + 1)
  .filter((number) => number !== 40)
  .map((number) => ({
    number,
    src: `/gallery/${String(number).padStart(2, "0")}.jpg`,
  }));

// Repeating fixed tile proportions for the collage.
const tileSizes = [
  "col-span-2 row-span-2",
  "col-span-1 row-span-2",
  "col-span-2 row-span-1",
  "col-span-1 row-span-1",
  "col-span-2 row-span-2",
  "col-span-1 row-span-2",
  "col-span-2 row-span-1",
  "col-span-1 row-span-1",
  "col-span-2 row-span-2",
  "col-span-1 row-span-1",
  "col-span-2 row-span-1",
  "col-span-1 row-span-2",
];

export default function Gallery() {
  const [selected, setSelected] = useState<number | null>(null);

  const next = () =>
    setSelected((current) =>
      current === null ? null : (current + 1) % photos.length
    );

  const previous = () =>
    setSelected((current) =>
      current === null
        ? null
        : (current - 1 + photos.length) % photos.length
    );

  return (
    <section
      id="gallery"
      className="overflow-hidden bg-[#F7F9FD] py-20 sm:py-24"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">

        {/* SECTION HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center"
        >
          <span className="text-xs font-bold uppercase tracking-[3px] text-[#2455B5]">
            Moments at Koustubha
          </span>

          <h2 className="mt-4 text-4xl font-extrabold text-[#142D79] sm:text-5xl lg:text-6xl">
            Little Moments,
            <span className="block text-[#2455B5]">
              Beautiful Memories.
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#52617D] sm:text-base">
            A collection of smiles, celebrations, learning and
            unforgettable experiences at Koustubha Kids Zone.
          </p>
        </motion.div>

        {/* LANDSCAPE PHOTO COLLAGE */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-7xl"
        >
          <div
            className="grid grid-cols-6 grid-flow-dense gap-1.5 sm:grid-cols-10 sm:gap-2 lg:grid-cols-12"
            style={{
              gridAutoRows: "clamp(42px, 5vw, 68px)",
            }}
          >
            {photos.map((photo, index) => (
              <motion.button
                key={photo.number}
                type="button"
                onClick={() => setSelected(index)}
                aria-label={`View photograph ${photo.number}`}
                whileHover={{ scale: 1.025 }}
                transition={{ duration: 0.2 }}
                className={`group relative min-h-0 min-w-0 overflow-hidden rounded-sm bg-[#DCE3F0] ${
                  tileSizes[index % tileSizes.length]
                }`}
              >
                <img
                  src={photo.src}
                  alt={`Koustubha Kids Zone photograph ${photo.number}`}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>

      {/* FULLSCREEN PHOTO VIEWER */}
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#07132F]/95 p-4"
          >
            <button
              type="button"
              aria-label="Close viewer"
              onClick={() => setSelected(null)}
              className="absolute right-5 top-5 text-white"
            >
              <X size={30} />
            </button>

            <button
              type="button"
              aria-label="Previous photograph"
              onClick={(event) => {
                event.stopPropagation();
                previous();
              }}
              className="absolute left-3 text-white sm:left-8"
            >
              <ChevronLeft size={38} />
            </button>

            <motion.div
              key={selected}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="flex max-h-[85vh] max-w-5xl flex-col items-center"
              onClick={(event) => event.stopPropagation()}
            >
              <img
                src={photos[selected].src}
                alt={`Koustubha Kids Zone photograph ${photos[selected].number}`}
                className="max-h-[78vh] max-w-full rounded-lg object-contain"
              />

              <p className="mt-4 text-sm text-white">
                Photograph {photos[selected].number} of 60
              </p>
            </motion.div>

            <button
              type="button"
              aria-label="Next photograph"
              onClick={(event) => {
                event.stopPropagation();
                next();
              }}
              className="absolute right-3 text-white sm:right-8"
            >
              <ChevronRight size={38} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
