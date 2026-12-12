
import { motion } from "framer-motion";
import { Trophy, Medal, Award } from "lucide-react";

const achievements = [
  {
    number: "01",
    title: "SYMIT'26",
    award: "1st Prize",
    category: "Paper Presentation",
    description:
      "Recognized for presenting an innovative technical paper.",
    icon: Trophy,
    images: ["/certificates/symit.jpeg"],
  },
  {
    number: "02",
    title: "Spring Fest 2K26",
    award: "1st Prize",
    category: "Paper Presentation",
    description:
      "Awarded first place for technical paper presentation.",
    icon: Medal,
    images: ["/certificates/springfest.jpeg"],
  },
  {
    number: "03",
    title: "YUKTHI 26",
    award: "1st Prize",
    category: "Hackathon",
    description:
      "Secured first place and received a cash prize of ₹20,000.",
    icon: Trophy,
    images: [
      "/certificates/yukthi1.jpeg",
      "/certificates/yukthi2.jpeg",
    ],
  },
  {
    number: "04",
    title: "SZIKRA 2.O 2K26",
    award: "2nd Prize",
    category: "Technical Competition",
    description:
      "Recognized with second place for technical innovation.",
    icon: Award,
    images: ["/certificates/szikra.jpeg"],
  },
];

function Achievements() {
  return (
    <section
      id="achievements"
      className="bg-[#11111b] px-5 py-8 text-white sm:px-8 md:px-12 md:py-10"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 max-w-2xl md:mb-12"
        >
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-violet-400 sm:text-sm">
            Milestones & Recognition
          </p>

          <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl">
            Achievements{" "}
            <span className="text-violet-400">& Awards.</span>
          </h2>

          <div className="mt-5 h-1 w-16 rounded-full bg-violet-400" />

          <p className="mt-6 text-sm leading-7 text-gray-400 sm:text-base">
            Every achievement represents dedication, teamwork,
            creativity and continuous learning.
          </p>
        </motion.div>

        {/* Achievement Gallery */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 md:gap-8">

          {achievements.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                className="group min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-[#191824] transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:shadow-[0_12px_40px_rgba(139,92,246,0.08)]"
              >

                {/* Photograph Gallery */}
                <div
                  className={`relative grid h-64 overflow-hidden bg-[#211d30] sm:h-72 ${
                    item.images.length > 1
                      ? "grid-cols-2"
                      : "grid-cols-1"
                  }`}
                >
                  {item.images.map((image, imageIndex) => (
                    <div
                      key={image}
                      className="relative flex min-w-0 items-center justify-center overflow-hidden border-b border-white/5 bg-[#211d30]"
                    >
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Icon
                          size={38}
                          strokeWidth={1.3}
                          className="text-violet-400/40"
                        />
                      </div>

                      <img
                        src={image}
                        alt={`${item.title} achievement photograph ${imageIndex + 1}`}
                        loading="lazy"
                        className="relative z-10 h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                        onError={(event) => {
                          event.currentTarget.style.display = "none";
                        }}
                      />

                      {item.images.length > 1 && imageIndex === 0 && (
                        <div className="absolute right-0 top-0 z-20 h-full w-px bg-white/10" />
                      )}
                    </div>
                  ))}

                  {/* Image Number */}
                  <span className="absolute left-4 top-4 z-20 rounded-full border border-white/10 bg-[#11111b]/80 px-3 py-1.5 text-xs font-medium text-violet-300 backdrop-blur-md">
                    {item.number}
                  </span>
                </div>

                {/* Achievement Information */}
                <div className="p-5 sm:p-7">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs font-medium uppercase tracking-[0.15em] text-violet-300">
                      {item.category}
                    </span>

                    <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-3 py-1.5 text-xs font-medium text-emerald-300">
                      <Trophy size={13} />
                      {item.award}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold leading-snug text-white sm:text-2xl">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-400 sm:text-base">
                    {item.description}
                  </p>
                </div>

              </motion.article>
            );
          })}

        </div>
      </div>
    </section>
  );
}

export default Achievements;
