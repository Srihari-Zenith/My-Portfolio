
import { motion } from "framer-motion";
import {
  Mail,
  Code2,
  Globe,
  ArrowUpRight,
} from "lucide-react";

const emailLink =
  "https://mail.google.com/mail/?view=cm&fs=1&to=sriharir122006@gmail.com";

const contactDetails = [
  {
    title: "Email",
    description: "Let's connect professionally",
    icon: Mail,
    href: emailLink,
  },
  {
    title: "GitHub",
    description: "Explore my projects and code",
    icon: Code2,
    href: "https://github.com/Srihari-Zenith",
  },
  {
    title: "LinkedIn",
    description: "Connect with me professionally",
    icon: Globe,
    href: "https://www.linkedin.com/in/sri-hari-r-zenith/",
  },
];

function Contact() {
  return (
    <section
      id="contact"
      className="bg-[#11111b] px-5 py-8 text-white sm:px-8 md:px-12 md:py-10"
    >
      <div className="mx-auto max-w-7xl">

        {/* Contact Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.25em] text-violet-400 sm:text-sm">
            Get In Touch
          </p>

          <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
            Let's Build Something
            <span className="mt-2 block text-violet-400">
              Amazing.
            </span>
          </h2>

          <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-violet-400" />

          <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-gray-400 sm:text-base">
            I'm always interested in exploring innovative ideas,
            collaborating on exciting projects and connecting
            with people who share a passion for technology.
          </p>

          {/* Main Email Button */}
          <motion.div
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.97 }}
            className="mt-9"
          >
            <a
              href={emailLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-violet-400 px-7 py-3.5 font-semibold text-[#11111b] transition-colors duration-300 hover:bg-violet-300"
            >
              <Mail size={19} />
              <span>Let's Talk</span>
              <ArrowUpRight size={18} />
            </a>
          </motion.div>
        </motion.div>

        {/* Contact Cards */}
        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-6 md:mt-14">

          {contactDetails.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.a
                key={item.title}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${item.title}`}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.1,
                }}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.98 }}
                className="group flex min-w-0 flex-col items-center rounded-2xl border border-white/10 bg-[#191824] px-5 py-8 text-center transition-all duration-300 hover:border-violet-400/40 hover:bg-violet-400/[0.04] sm:px-4 sm:py-9"
              >
                {/* Icon */}
                <div className="mb-6 flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-violet-400/15 bg-violet-400/10 transition-transform duration-300 group-hover:scale-105">
                  <Icon
                    size={25}
                    strokeWidth={1.8}
                    className="text-violet-400"
                  />
                </div>

                {/* Contact Title */}
                <h3 className="text-lg font-semibold text-white sm:text-xl">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="mt-2 min-h-12 text-sm leading-6 text-gray-400">
                  {item.description}
                </p>

                {/* Link Indicator */}
                <div className="mt-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] transition-all duration-300 group-hover:border-violet-400/40 group-hover:bg-violet-400/10">
                  <ArrowUpRight
                    size={17}
                    className="text-violet-400"
                  />
                </div>
              </motion.a>
            );
          })}

        </div>
      </div>
    </section>
  );
}

export default Contact;
