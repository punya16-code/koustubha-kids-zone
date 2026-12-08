
import { Users, Heart } from "lucide-react";

const leaders = [
  {
    name: "Mr. Rakesh Balakrishna",
    role: "Co-founder & Principal",
    icon: Users,
    header: "#192F78",
    paragraphs: [
      "Mr. Rakesh Balakrishna co-founded Koustubha Kids Zone in 1998 with the objective of providing quality pre-school education.",
      "A certified Child Life Specialist, he believes in partnering with parents and nurturing a love for learning and discovery through fun. His vision focuses on quality education supported by excellent infrastructure.",
    ],
    qualification: "Certified Child Life Specialist",
  },
  {
    name: "Mrs. Anitha",
    role: "Senior Co-ordinator",
    icon: Heart,
    header: "#285BB5",
    paragraphs: [
      "With a Master's qualification in Child Development Programmes, Mrs. Anitha brings a strong passion for teaching and working with young children.",
      "She is dedicated to nurturing a love for learning and discovery through fun, making children's early learning experiences meaningful and engaging.",
    ],
    qualification: "Master's in Child Development Programmes",
  },
];

function LeadershipCard({
  person,
}: {
  person: (typeof leaders)[number];
}) {
  const Icon = person.icon;

  return (
    <article className="overflow-hidden rounded-xl border border-[#E0E5EF] bg-white">
      <div
        className="flex min-h-[162px] flex-col items-center justify-center px-5 py-7 text-center text-white"
        style={{ backgroundColor: person.header }}
      >
        <div className="flex h-[52px] w-[52px] items-center justify-center rounded-full border border-[#FFD447]/60 bg-white/10 text-[#FFD447]">
          <Icon size={24} strokeWidth={1.7} />
        </div>

        <p className="mt-4 text-[9px] font-extrabold uppercase tracking-[2px] text-[#FFD447]">
          {person.role}
        </p>

        <h3 className="mt-3 font-serif text-2xl font-bold tracking-tight sm:text-[25px]">
          {person.name}
        </h3>
      </div>

      <div className="flex min-h-[250px] flex-col p-6 sm:p-7">
        <p className="text-[9px] font-extrabold uppercase tracking-[1.8px] text-[#2855A0]">
          {person.role}
        </p>

        <div className="mt-4 space-y-3 text-[13px] leading-[1.9] text-[#718096]">
          {person.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-5 border-t border-[#E5E9F0] pt-4">
          <p className="text-[11px] font-extrabold text-[#192F78]">
            {person.qualification}
          </p>
        </div>
      </div>
    </article>
  );
}

export default function Leadership() {
  return (
    <section
      id="leadership"
      className="bg-[#F7F8FC] py-20 sm:py-24 lg:py-28"
    >
      <div className="container">
        <div className="max-w-[620px]">
          <p className="section-label">
            The People Behind Koustubha
          </p>

          <h2 className="mt-5 font-serif text-[40px] font-bold leading-[1.08] tracking-tight text-[#192F78] sm:text-[48px] lg:text-[52px]">
            Meet the People
            <br />
            Behind Our <span className="text-[#285BB5]">Journey.</span>
          </h2>

          <p className="mt-5 max-w-[450px] text-[14px] leading-[1.9] text-[#788397] sm:text-[15px]">
            Every institution is shaped by the people behind it. Meet the
            individuals whose vision, dedication and passion for education
            are part of Koustubha's story.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:mt-12">
          {leaders.map((person) => (
            <LeadershipCard key={person.name} person={person} />
          ))}
        </div>
      </div>
    </section>
  );
}
