
import { motion } from "framer-motion";
import {
  BrainCircuit,
  TrendingUp,
  BarChart3,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";

const projects = [
  {
    number: "01",
    title: "Stock Price Prediction",
    category: "Machine Learning & Deep Learning",
    description:
      "A stock market forecasting application using historical stock data, regression techniques and LSTM-based deep learning models.",
    technologies: ["Python", "PyTorch", "LSTM", "FastAPI", "React"],
    icon: TrendingUp,
  },
  {
    number: "02",
    title: "TruthGuard",
    category: "AI & Cybersecurity",
    description:
      "An intelligent detection system designed to identify fake news and suspicious profiles using machine learning techniques.",
    technologies: ["Python", "Machine Learning", "Flask", "Android"],
    icon: ShieldCheck,
  },
  {
    number: "03",
    title: "School Dropout Rate Prediction",
    category: "Predictive Analytics",
    description:
      "A predictive analytics project exploring Tamil Nadu government data to study school dropout patterns and identify potential risk factors.",
    technologies: ["Python", "Pandas", "Machine Learning", "Data Analysis"],
    icon: BrainCircuit,
  },
  {
    number: "04",
    title: "Pizza Sales Dashboard",
    category: "Business Intelligence",
    description:
      "An interactive Power BI dashboard that analyzes pizza sales data and presents business insights through visual reports.",
    technologies: ["Power BI", "Data Analytics", "Data Visualization"],
    icon: BarChart3,
  },
];

function Projects() {
  return (
    <section
      id="projects"
      className="bg-[#11111b] px-5 py-8 text-white sm:px-8 md:px-12 md:py-10"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 max-w-2xl md:mb-12"
        >
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-violet-400 sm:text-sm">
            What I've Built
          </p>

          <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl">
            Featured{" "}
            <span className="text-violet-400">
              Projects.
            </span>
          </h2>

          <div className="mt-6 h-1 w-16 rounded-full bg-violet-400" />

          <p className="mt-6 text-base leading-8 text-gray-400">
            A collection of projects where I apply my
            technical knowledge to solve practical problems
            and explore innovative ideas.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 items-stretch gap-7 md:grid-cols-2 lg:gap-8">

          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.article
                key={project.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.1,
                }}
                className="group flex min-w-0 flex-col rounded-2xl border border-white/10 bg-[#191824] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:shadow-[0_16px_45px_rgba(139,92,246,0.07)] sm:p-8 lg:p-9"
              >
                {/* Project Number and Icon */}
                <div className="mb-9 flex items-center justify-between gap-4">
                  <span className="text-xs font-semibold tracking-[0.2em] text-violet-400 sm:text-sm">
                    PROJECT / {project.number}
                  </span>

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-violet-400/15 bg-violet-400/10 transition-transform duration-300 group-hover:scale-105">
                    <Icon
                      size={26}
                      strokeWidth={1.8}
                      className="text-violet-400"
                    />
                  </div>
                </div>

                {/* Category */}
                <p className="mb-3 text-xs font-medium uppercase leading-6 tracking-[0.12em] text-violet-300">
                  {project.category}
                </p>

                {/* Project Title */}
                <h3 className="mb-5 break-words text-xl font-semibold leading-snug text-white sm:text-2xl">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="mb-8 text-sm leading-8 text-gray-400 sm:text-base">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mb-9 flex flex-wrap items-center gap-2.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex max-w-full items-center rounded-lg border border-violet-400/15 bg-violet-400/[0.06] px-3 py-2 text-xs leading-5 text-violet-200 transition-colors duration-300 hover:border-violet-400/40 sm:text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Bottom Detail Row */}
                <div className="mt-auto flex items-center justify-between gap-4 border-t border-white/10 pt-6">
                  <span className="text-sm font-medium text-gray-400">
                    Project Overview
                  </span>

                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04]">
                    <ArrowUpRight
                      size={18}
                      className="text-violet-400"
                    />
                  </div>
                </div>
              </motion.article>
            );
          })}

        </div>
      </div>
    </section>
  );
}

export default Projects;
