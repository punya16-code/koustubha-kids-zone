
"use client";

import { motion } from "framer-motion";
import {
  BookOpen,
  Heart,
  Target,
  Eye,
  Compass,
  GraduationCap,
  Sparkles,
} from "lucide-react";

const statements = [
  {
    number: "01",
    title: "Our Mission",
    text: "Nurturing students to learn and grow.",
    icon: Target,
    color: "#2455B5",
  },
  {
    number: "02",
    title: "Our Vision",
    text: "Strengthening human relationships and promoting social justice through academic excellence.",
    icon: Eye,
    color: "#B78B16",
  },
  {
    number: "03",
    title: "Our Aim",
    text: "Our Aim is to make learning more lively and meaningful experience for students by equipping teachers with relevant resources & materials. Culturing a method of system for students to learn and grow along.",
    icon: Compass,
    color: "#39845D",
  },
  {
    number: "04",
    title: "Our Goal",
    text: "To stimulate student's curiosity, guide them to explore, help them to acquire skills and install the joy of learning which would set the tone for the rest of their lives.",
    icon: GraduationCap,
    color: "#C65B58",
  },
];

const leaders = [
  {
    name: "Mr. Rakesh Balakrishna",
    role: "Principal",
    qualification: "Certified Child Life Specialist",
    icon: UsersIcon,
    color: "#192F78",
    description:
      "Mr. Rakesh Balakrishna, a certified Child Life Specialist, co-founded Koustubha Kids Zone at Vijayanagar, Bangalore in 1998 with the objective of providing quality pre-school education. He is passionate about providing child-centric education by partnering with parents and is dedicated to instilling a love for learning and discovery through fun in little children.",
  },
  {
    name: "Mrs. Anitha",
    role: "Senior Co-ordinator",
    qualification: "Child Development Programme",
    icon: Heart,
    color: "#285BB5",
    description:
      "Mrs. Anitha has a qualification in Child Development Programme and is highly passionate about teaching kids. She is dedicated to nurturing a love for learning and discovery through fun in little children.",
  },
];

function UsersIcon({ size = 24 }: { size?: number }) {
  return <BookOpen size={size} />;
}

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 },
};

export default function About() {
  return (
    <section id="about" className="overflow-hidden bg-white">

      {/* OUR STORY */}
      <div className="container section-padding">
        <div className="grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">

          {/* ESTABLISHMENT PANEL */}
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            whileHover={{ rotateY: -4, rotateX: 2 }}
            style={{ transformStyle: "preserve-3d" }}
            className="relative min-h-[390px] overflow-hidden rounded-2xl bg-[#192F78] p-9 text-white shadow-2xl sm:p-12"
          >
            <div className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full border border-white/15" />
            <div className="pointer-events-none absolute -right-5 -top-10 h-52 w-52 rounded-full border border-[#FFD447]/20" />

            <p className="relative text-sm font-black uppercase tracking-[3px] text-[#FFD447]">
              Our Beginning
            </p>

            <h2 className="relative mt-7 text-7xl font-black tracking-tight text-[#FFD447] sm:text-8xl">
              1998
            </h2>

            <p className="relative mt-5 max-w-[260px] text-xl font-bold leading-relaxed text-white">
              A journey dedicated to learning and growth.
            </p>

            <div className="relative mt-12 border-t border-white/25 pt-6">
              <p className="text-base font-medium text-white/85">
                Established on
              </p>
              <p className="mt-2 text-lg font-black text-white">
                14 November 1998
              </p>
            </div>

            <div className="absolute bottom-0 right-0 bg-[#FFD447] px-7 py-3 text-xs font-black uppercase tracking-wider text-[#192F78]">
              Growing Together
            </div>
          </motion.div>

          {/* STORY CONTENT */}
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <p className="section-label">Discover Koustubha</p>

            <h2 className="mt-5 text-4xl font-black leading-[1.12] tracking-tight text-[#192F78] sm:text-5xl">
              Welcome to
              <br />
              Koustubha Kids Zone.
            </h2>

            <div className="mt-7 space-y-5 text-[17px] font-medium leading-8 text-[#526078] sm:text-lg">
              <p>
                KOUSTUBHA IS A NON-PROFIT EDUCATIONAL SERVICE RESOURCE
                CENTER. OUR AIM IS TO MAKE LEARNING A MORE LIVELY AND
                MEANINGFUL EXPERIENCE FOR CHILDREN BY EQUIPPING TEACHERS
                WITH RELEVANT RESOURCES, MATERIALS, CULTURAL METHOD BASED
                ON MONTESSORI SYSTEM FOR KIDS TO LEARN AND GROW ALONG.
              </p>

              <p>
                KOUSTUBHA OPENED ON CHILDREN'S DAY, NOVEMBER 14, 1998.
                WE WORK TOWARDS EXPLORING THE INNATE POTENTIAL OF EACH
                CHILD BELIEVING AN EACH CHILD TO BE UNIQUE. OUR GOAL IS
                TO STIMULATE THEIR CURIOSITY, GUIDE THEM TO EXPLORE,
                HELP THEM TO ACQUIRE SKILLS AND INSTALL THE JOY OF
                LEARNING WHICH WOULD SET THE TONE FOR THE REST OF
                THEIR LIVES.
              </p>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FFF2BF] text-[#192F78]">
                <Sparkles size={21} />
              </span>
              <p className="text-base font-extrabold text-[#192F78]">
                Every child is unique. Every journey matters.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* MISSION, VISION, AIM AND GOAL */}
      <div className="relative overflow-hidden bg-[#F4F6FB] py-20 sm:py-24">
        <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#DCE6FA]/60 blur-3xl" />
        <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#FFF0B8]/50 blur-3xl" />

        <div className="container relative">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mx-auto max-w-3xl text-center"
          >
            <p className="section-label">What Guides Us</p>

            <h2 className="mt-5 text-4xl font-black leading-tight text-[#192F78] sm:text-5xl">
              Our Purpose.
              <span className="text-[#285BB5]"> Our Promise.</span>
            </h2>

            <p className="mt-5 text-lg font-medium leading-8 text-[#526078]">
              The principles that shape our approach to children's learning
              and growth.
            </p>
          </motion.div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {statements.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  key={item.number}
                  variants={reveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.65,
                    delay: (index % 2) * 0.12,
                  }}
                  whileHover={{
                    y: -8,
                    rotateX: 2,
                    rotateY: index % 2 === 0 ? 2 : -2,
                  }}
                  style={{ transformStyle: "preserve-3d" }}
                  className="group relative overflow-hidden rounded-2xl border border-[#E0E6F0] bg-white p-8 shadow-sm transition-shadow duration-300 hover:shadow-2xl sm:p-10"
                >
                  <div
                    className="absolute right-0 top-0 h-36 w-36 rounded-bl-full opacity-[0.07]"
                    style={{ backgroundColor: item.color }}
                  />

                  <div className="relative flex items-center justify-between">
                    <span
                      className="text-sm font-black tracking-[3px]"
                      style={{ color: item.color }}
                    >
                      {item.number}
                    </span>

                    <span
                      className="flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110"
                      style={{
                        backgroundColor: `${item.color}15`,
                        color: item.color,
                      }}
                    >
                      <Icon size={27} strokeWidth={1.8} />
                    </span>
                  </div>

                  <h3 className="relative mt-7 text-2xl font-black text-[#192F78] sm:text-3xl">
                    {item.title}
                  </h3>

                  <p className="relative mt-4 text-[17px] font-medium leading-8 text-[#526078]">
                    {item.text}
                  </p>

                  <div
                    className="mt-7 h-1 w-16 rounded-full transition-all duration-500 group-hover:w-28"
                    style={{ backgroundColor: item.color }}
                  />
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>

      {/* FOUNDER AND TEAM */}
      <div id="leadership" className="bg-[#F7F8FC] py-20 sm:py-24 lg:py-28">
        <div className="container">

          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="max-w-[680px]"
          >
            <p className="section-label">
              The People Behind Koustubha
            </p>

            <h2 className="mt-5 font-serif text-[40px] font-bold leading-[1.1] tracking-tight text-[#192F78] sm:text-[50px]">
              Meet the People
              <br />
              Behind Our <span className="text-[#285BB5]">Journey.</span>
            </h2>

            <p className="mt-5 text-lg font-medium leading-8 text-[#526078]">
              Every institution is shaped by the people behind it. Meet
              the individuals whose vision, dedication and passion for
              education are part of Koustubha's story.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-7 md:grid-cols-2">
            {leaders.map((person, index) => {
              const Icon = person.icon;

              return (
                <motion.article
                  key={person.name}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.75, delay: index * 0.15 }}
                  whileHover={{ y: -8, rotateX: 2 }}
                  style={{ transformStyle: "preserve-3d" }}
                  className="overflow-hidden rounded-2xl border border-[#E0E5EF] bg-white shadow-sm transition-shadow duration-300 hover:shadow-2xl"
                >
                  {/* PROFILE HEADER */}
                  <div
                    className="flex min-h-[190px] flex-col items-center justify-center px-6 py-8 text-center text-white"
                    style={{ backgroundColor: person.color }}
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#FFD447]/70 bg-white/10 text-[#FFD447]">
                      <Icon size={29} strokeWidth={1.8} />
                    </div>

                    <p className="mt-4 text-xs font-black uppercase tracking-[2px] text-[#FFE16B]">
                      {person.role}
                    </p>

                    <h3 className="mt-3 font-serif text-2xl font-bold text-white sm:text-[28px]">
                      {person.name}
                    </h3>
                  </div>

                  {/* PROFILE DETAILS */}
                  <div className="p-7 sm:p-9">
                    <p className="text-xs font-black uppercase tracking-[2px] text-[#2855A0]">
                      {person.role}
                    </p>

                    <p className="mt-5 text-base font-medium leading-8 text-[#526078]">
                      {person.description}
                    </p>

                    <div className="mt-7 border-t border-[#E5E9F0] pt-5">
                      <p className="text-sm font-extrabold text-[#192F78]">
                        {person.qualification}
                      </p>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>

          <p className="mt-6 text-sm font-medium text-[#68758A]">
            Portrait photographs can be added once approved photographs
            of the individuals are available.
          </p>
        </div>
      </div>
    </section>
  );
}
