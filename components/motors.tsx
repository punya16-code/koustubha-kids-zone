
"use client";

import { motion } from "framer-motion";

const motors = [
  {
    name: "Creativity",
    color: "#D98B20",
    light: "#FFF0D5",
    position: "top",
    items: ["Music", "Construction", "Role Play", "Visual Art"],
  },
  {
    name: "Sensorimotor",
    color: "#2879B9",
    light: "#DCEEFF",
    position: "left",
    items: ["Daily Life Skills", "Sensorial", "Gross Motor", "Fine Motor"],
  },
  {
    name: "Personality",
    color: "#26834D",
    light: "#DDF2DF",
    position: "right",
    items: ["Problem Solving", "Decision Making", "Social Skills", "Independence"],
  },
  {
    name: "Language",
    color: "#A66B25",
    light: "#F9E4C9",
    position: "bottom-left",
    items: ["Expression", "Vocabulary", "Grammar", "Phonology"],
  },
  {
    name: "Cognitive",
    color: "#873A80",
    light: "#EDE0F5",
    position: "bottom-right",
    items: ["Science", "Mathematics", "Environment", "Others"],
  },
];

function TreeDiagram() {
  return (
    <div className="mx-auto w-full max-w-[850px]">
      <svg
        viewBox="0 0 760 700"
        role="img"
        aria-labelledby="tree-title tree-description"
        className="h-auto w-full overflow-visible"
      >
        <title id="tree-title">Koustubha Kids Zone - Five Motors of Teaching</title>
        <desc id="tree-description">
          A tree diagram showing Creativity, Sensorimotor, Personality,
          Language and Cognitive as five interconnected motors of teaching.
        </desc>

        <defs>
          <filter id="tree-shadow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow
              dx="0"
              dy="7"
              stdDeviation="8"
              floodColor="#142D79"
              floodOpacity="0.10"
            />
          </filter>
        </defs>

        {/* TREE CANOPY: FIVE CONNECTED LEARNING AREAS */}
        <g filter="url(#tree-shadow)">
          <ellipse
            cx="380"
            cy="160"
            rx="155"
            ry="105"
            fill="#FFF0D5"
            stroke="#D98B20"
            strokeWidth="2"
          />
          <ellipse
            cx="245"
            cy="300"
            rx="150"
            ry="112"
            fill="#DCEEFF"
            stroke="#2879B9"
            strokeWidth="2"
          />
          <ellipse
            cx="515"
            cy="300"
            rx="150"
            ry="112"
            fill="#DDF2DF"
            stroke="#26834D"
            strokeWidth="2"
          />
          <ellipse
            cx="280"
            cy="445"
            rx="145"
            ry="100"
            fill="#F9E4C9"
            stroke="#A66B25"
            strokeWidth="2"
          />
          <ellipse
            cx="480"
            cy="445"
            rx="145"
            ry="100"
            fill="#EDE0F5"
            stroke="#873A80"
            strokeWidth="2"
          />
        </g>

        {/* TOP: CREATIVITY */}
        <text x="380" y="92" textAnchor="middle" fill="#172443" fontSize="19" fontWeight="700">
          Music
        </text>
        <text x="380" y="122" textAnchor="middle" fill="#172443" fontSize="18">
          Construction
        </text>
        <text x="380" y="152" textAnchor="middle" fill="#172443" fontSize="18">
          Role Play
        </text>
        <text x="380" y="182" textAnchor="middle" fill="#172443" fontSize="18">
          Visual Art
        </text>
        <rect x="310" y="202" width="140" height="38" rx="19" fill="#D98B20" />
        <text x="380" y="227" textAnchor="middle" fill="white" fontSize="18" fontWeight="700">
          Creativity
        </text>

        {/* LEFT: SENSORIMOTOR */}
        <text x="145" y="250" fill="#172443" fontSize="16">Daily Life Skills</text>
        <text x="155" y="281" fill="#172443" fontSize="17">Sensorial</text>
        <text x="125" y="312" fill="#172443" fontSize="17">Gross Motor</text>
        <text x="155" y="343" fill="#172443" fontSize="17">Fine Motor</text>
        <rect x="178" y="355" width="145" height="40" rx="20" fill="#2879B9" />
        <text x="250" y="381" textAnchor="middle" fill="white" fontSize="17" fontWeight="700">
          Sensorimotor
        </text>

        {/* RIGHT: PERSONALITY */}
        <text x="485" y="250" fill="#172443" fontSize="17">Problem Solving</text>
        <text x="490" y="281" fill="#172443" fontSize="17">Decision Making</text>
        <text x="520" y="312" fill="#172443" fontSize="17">Social Skills</text>
        <text x="525" y="343" fill="#172443" fontSize="17">Independence</text>
        <rect x="445" y="355" width="145" height="40" rx="20" fill="#26834D" />
        <text x="517" y="381" textAnchor="middle" fill="white" fontSize="18" fontWeight="700">
          Personality
        </text>

        {/* BOTTOM LEFT: LANGUAGE */}
        <text x="190" y="425" fill="#172443" fontSize="17">Expression</text>
        <text x="190" y="455" fill="#172443" fontSize="17">Vocabulary</text>
        <text x="190" y="485" fill="#172443" fontSize="17">Grammar</text>
        <text x="190" y="515" fill="#172443" fontSize="17">Phonology</text>
        <rect x="220" y="530" width="125" height="38" rx="19" fill="#A66B25" />
        <text x="282" y="555" textAnchor="middle" fill="white" fontSize="18" fontWeight="700">
          Language
        </text>

        {/* BOTTOM RIGHT: COGNITIVE */}
        <text x="430" y="425" fill="#172443" fontSize="17">Science</text>
        <text x="430" y="455" fill="#172443" fontSize="17">Mathematics</text>
        <text x="430" y="485" fill="#172443" fontSize="17">Environment</text>
        <text x="430" y="515" fill="#172443" fontSize="17">Others</text>
        <rect x="420" y="530" width="125" height="38" rx="19" fill="#873A80" />
        <text x="482" y="555" textAnchor="middle" fill="white" fontSize="18" fontWeight="700">
          Cognitive
        </text>

        {/* CENTRAL SCHOOL IDENTITY */}
        <circle cx="380" cy="320" r="65" fill="#FFFFFF" stroke="#142D79" strokeWidth="3" />
        <circle cx="380" cy="320" r="54" fill="#F7F9FD" stroke="#D7A900" strokeWidth="2" />
        <path
          d="M380 287 L411 310 L402 350 L358 350 L349 310 Z"
          fill="#DCEEFF"
          stroke="#142D79"
          strokeWidth="2"
        />
        <path
          d="M380 287 L380 350 M349 310 L380 330 L411 310"
          fill="none"
          stroke="#26834D"
          strokeWidth="3"
        />
        <text x="380" y="370" textAnchor="middle" fill="#142D79" fontSize="10" fontWeight="700">
          KOUSTUBHA KIDS ZONE
        </text>

        {/* TREE TRUNK AND ROOTS */}
        <path
          d="M350 565
             C350 592 325 608 300 635
             C330 625 355 628 380 650
             C405 628 430 625 460 635
             C435 608 410 592 410 565
             L397 565
             C395 594 385 606 380 615
             C375 606 365 594 363 565 Z"
          fill="#142D79"
        />
        <path
          d="M380 615 C365 591 335 580 305 578"
          fill="none"
          stroke="#142D79"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path
          d="M380 615 C395 591 425 580 455 578"
          fill="none"
          stroke="#142D79"
          strokeWidth="9"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export default function Motors() {
  return (
    <section
      id="motors"
      className="section-padding overflow-hidden bg-white"
    >
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="section-label">
            Our Teaching Philosophy
          </span>

          <h2 className="heading-display mt-5 text-[38px] leading-tight text-[#142D79] sm:text-[52px]">
            5 Motors of
            <span className="text-[#2455B5]"> Teaching.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-[1.9] text-[#65718A] sm:text-[17px]">
            At Koustubha Kids Zone, learning is viewed as a connected
            journey. Five motors come together to encourage children
            to explore, express, think, grow and discover.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8 }}
          className="mt-10 rounded-[28px] border border-[#E5EAF3] bg-[#F7F9FD] p-3 shadow-[0_20px_60px_rgba(20,45,121,0.07)] sm:mt-14 sm:p-8"
        >
          <TreeDiagram />
        </motion.div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {motors.map((motor, index) => (
            <motion.div
              key={motor.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="rounded-xl border border-[#E5EAF3] p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              style={{ backgroundColor: motor.light }}
            >
              <div
                className="mb-3 h-1.5 w-10 rounded-full"
                style={{ backgroundColor: motor.color }}
              />
              <h3
                className="text-[16px] font-extrabold"
                style={{ color: motor.color }}
              >
                {motor.name}
              </h3>
              <ul className="mt-3 space-y-2">
                {motor.items.map((item) => (
                  <li
                    key={item}
                    className="text-[12px] leading-5 text-[#34425E]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
