
import { motion } from "framer-motion";
import {
  Code2,
  Database,
  BrainCircuit,
  BarChart3,
  Wrench,
} from "lucide-react";

const skillCategories = [
  {
    title: "Programming Languages",
    icon: Code2,
    skills: ["Python", "Java", "R", "SQL"],
  },
  {
    title: "Data Science & Analytics",
    icon: BarChart3,
    skills: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Power BI"],
  },
  {
    title: "Machine Learning & Deep Learning",
    icon: BrainCircuit,
    skills: [
      "Scikit-learn",
      "TensorFlow",
      "PyTorch",
      "LSTM",
      "GRU",
      "MediaPipe",
    ],
  },
  {
    title: "Databases",
    icon: Database,
    skills: ["MySQL", "PostgreSQL", "MongoDB"],
  },
  {
    title: "Tools & Development",
    icon: Wrench,
    skills: [
      "VS Code",
      "Jupyter Notebook",
      "Git",
      "GitHub",
      "React",
      "Node.js",
    ],
  },
];

function Skills() {
  return (
    <section
      id="skills"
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
            My Technical Expertise
          </p>

          <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl">
            Technical <span className="text-violet-400">Skills.</span>
          </h2>

          <div className="mt-5 h-1 w-16 rounded-full bg-violet-400" />

          <p className="mt-6 max-w-xl text-sm leading-7 text-gray-400 sm:text-base">
            Technologies, programming languages and tools I explore
            and use to build intelligent solutions.
          </p>
        </motion.div>

        {/* Skill Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">

          {skillCategories.map((category, index) => {
            const Icon = category.icon;

            return (
              <motion.article
                key={category.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.1,
                }}
                className="group flex min-w-0 flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:bg-violet-400/[0.04] sm:p-7"
              >
                {/* Category Icon */}
                <div className="mb-6 flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-violet-400/10 bg-violet-400/10 transition-transform duration-300 group-hover:scale-105">
                  <Icon
                    size={26}
                    strokeWidth={1.8}
                    className="text-violet-400"
                  />
                </div>

                {/* Category Title */}
                <h3 className="mb-5 min-w-0 break-words text-lg font-semibold leading-snug text-white sm:text-xl">
                  {category.title}
                </h3>

                {/* Individual Skills */}
                <div className="flex flex-wrap items-start gap-2.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex max-w-full items-center rounded-lg border border-white/10 bg-[#11111b]/70 px-3 py-2 text-xs leading-relaxed text-gray-300 transition-colors duration-300 hover:border-violet-400/40 hover:text-violet-300 sm:text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}

        </div>
      </div>
    </section>
  );
}

export default Skills;
