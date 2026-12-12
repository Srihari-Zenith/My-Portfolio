
import { motion } from "framer-motion";
import { GraduationCap, BookOpen, Award } from "lucide-react";

const education = [
  {
    icon: GraduationCap,
    degree: "B.Tech – Artificial Intelligence and Data Science",
    institution: "KPR Institute of Engineering and Technology",
    status: "Currently Pursuing",
    description:
      "Developing knowledge in Artificial Intelligence, Machine Learning, Data Science and intelligent technologies.",
    type: "Undergraduate Degree",
  },
  {
    icon: BookOpen,
    degree: "B.Sc – Computer Science",
    institution: "Bharathidasan University",
    status: "Currently Pursuing",
    description:
      "Building a strong foundation in Computer Science through correspondence education.",
    type: "Additional Academic Qualification",
  },
];

function Education() {
  return (
    <section
      id="education"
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
            My Academic Journey
          </p>

          <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl">
            Education<span className="text-violet-400">.</span>
          </h2>

          <div className="mt-5 h-1 w-16 rounded-full bg-violet-400" />

          <p className="mt-6 max-w-xl text-sm leading-7 text-gray-400 sm:text-base">
            My educational journey reflects my passion for
            technology, continuous learning and academic growth.
          </p>
        </motion.div>

        {/* Education Timeline */}
        <div className="relative max-w-5xl">

          <div className="absolute bottom-10 left-[21px] top-10 w-px bg-violet-400/25" />

          <div className="space-y-8 sm:space-y-10">
            {education.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.degree}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.15,
                  }}
                  className="relative grid grid-cols-[44px_minmax(0,1fr)] items-start gap-3 sm:grid-cols-[48px_minmax(0,1fr)] sm:gap-6"
                >
                  {/* Timeline Icon */}
                  <div className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-violet-400/30 bg-[#191827] sm:h-12 sm:w-12">
                    <Icon
                      size={21}
                      strokeWidth={1.8}
                      className="text-violet-400"
                    />
                  </div>

                  {/* Education Card */}
                  <div className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-300 hover:border-violet-400/40 sm:p-7 md:p-8">

                    <div className="mb-5 flex flex-wrap items-center gap-3">
                      <span className="inline-flex max-w-full rounded-full border border-violet-400/15 bg-violet-400/10 px-3 py-2 text-[10px] font-medium uppercase leading-relaxed tracking-wider text-violet-300 sm:px-4 sm:text-xs">
                        {item.type}
                      </span>

                      <span className="inline-flex items-center rounded-full border border-emerald-400/20 bg-emerald-400/5 px-3 py-2 text-[10px] font-medium leading-relaxed text-emerald-300 sm:text-xs">
                        {item.status}
                      </span>
                    </div>

                    <h3 className="break-words text-lg font-semibold leading-snug text-white sm:text-xl md:text-2xl">
                      {item.degree}
                    </h3>

                    <p className="mt-3 break-words text-sm font-medium leading-7 text-violet-300 sm:text-base">
                      {item.institution}
                    </p>

                    <p className="mt-4 text-sm leading-7 text-gray-400 sm:text-base">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Learning Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-10 flex max-w-4xl items-start gap-4 rounded-xl border border-white/5 bg-white/[0.02] p-5 sm:mt-12 sm:p-6"
        >
          <Award
            size={23}
            className="mt-1 shrink-0 text-violet-400"
          />

          <p className="text-sm leading-7 text-gray-400 sm:text-base">
            Learning is a continuous journey, and I believe in
            growing through knowledge and practical experience.
          </p>
        </motion.div>

      </div>
    </section>
  );
}

export default Education;
