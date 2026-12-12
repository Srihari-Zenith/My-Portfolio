
import { motion } from "framer-motion";
import { GraduationCap, Brain, Code2, Lightbulb } from "lucide-react";

const highlights = [
  {
    icon: GraduationCap,
    title: "Education",
    description: "B.Tech in Artificial Intelligence and Data Science",
  },
  {
    icon: Brain,
    title: "Core Interest",
    description: "Artificial Intelligence & Machine Learning",
  },
  {
    icon: Code2,
    title: "Development",
    description: "Building practical technology solutions",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "Research, problem-solving and new ideas",
  },
];

function About() {
  return (
    <section
      id="about"
      className="bg-[#11111b] text-white py-8 md:py-10 px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <p className="text-violet-400 uppercase tracking-[0.3em] text-sm mb-4">
            Get to know me
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            About <span className="text-violet-400">Me.</span>
          </h2>

          <div className="w-16 h-1 bg-violet-400 rounded-full mt-6" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-14 items-start">

          {/* Introduction */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="text-2xl font-semibold text-gray-100 mb-6">
              A little about my journey
            </h3>

            <p className="text-gray-400 leading-8 mb-5">
              I am Sri Hari R., an undergraduate student pursuing
              B.Tech in Artificial Intelligence and Data Science
              at KPR Institute of Engineering and Technology.
            </p>

            <p className="text-gray-400 leading-8 mb-5">
              Alongside my engineering degree, I am pursuing
              B.Sc Computer Science through Bharathidasan
              University.
            </p>

            <p className="text-gray-400 leading-8 mb-5">
              My interests include Artificial Intelligence,
              Machine Learning and Data Analytics. I enjoy
              exploring new technologies and developing
              practical solutions to real-world problems.
            </p>

            <p className="text-gray-400 leading-8">
              I continuously work on improving my technical
              knowledge through projects, internships,
              research and collaborative learning.
            </p>
          </motion.div>

          {/* Highlight Cards */}
          <div className="grid sm:grid-cols-2 gap-5">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.12,
                  }}
                  className="p-6 rounded-2xl border border-white/10 bg-white/[0.03] hover:border-violet-400/40 hover:bg-violet-400/[0.04] transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-violet-400/10 flex items-center justify-center mb-5">
                    <Icon size={23} className="text-violet-400" />
                  </div>

                  <h4 className="text-lg font-semibold mb-3">
                    {item.title}
                  </h4>

                  <p className="text-sm text-gray-400 leading-6">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;
