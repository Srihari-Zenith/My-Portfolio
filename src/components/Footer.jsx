
import { ArrowUp, Heart } from "lucide-react";

function Footer() {
  return (
    <footer className="w-full border-t border-white/10 bg-[#11111b] px-5 py-6 sm:px-8 md:px-12">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-4 md:flex-row">

        {/* Copyright */}
        <p className="text-center text-sm leading-6 text-gray-400">
          © {new Date().getFullYear()} Sri Hari R.
          All rights reserved.
        </p>

        {/* Credits */}
        <p className="flex items-center gap-2 text-sm text-gray-400">
          Crafted with
          <Heart
            size={15}
            className="shrink-0 text-violet-400"
          />
          using React
        </p>

        {/* Back to Top */}
        <a
          href="#home"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 text-violet-400 transition-all duration-300 hover:border-violet-400 hover:bg-violet-400 hover:text-[#11111b]"
          aria-label="Back to top"
        >
          <ArrowUp size={18} />
        </a>

      </div>
    </footer>
  );
}

export default Footer;
