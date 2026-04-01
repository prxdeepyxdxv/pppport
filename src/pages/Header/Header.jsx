import { useState } from "react";
import {
  FaHome,
  FaLaptopCode,
  FaBriefcase,
  FaGraduationCap,
  FaCode,
  FaEnvelope,
  FaBars,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { id: "home", icon: FaHome, text: "Home", path: "#home" },
    { id: "skills", icon: FaCode, text: "Skills", path: "#skills" },
    { id: "experience", icon: FaBriefcase, text: "Experience", path: "#experience" },
    { id: "education", icon: FaGraduationCap, text: "Education", path: "#education" },
    { id: "projects", icon: FaLaptopCode, text: "Projects", path: "#projects" },
    { id: "contact", icon: FaEnvelope, text: "Contact", path: "#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-gray-900/95 backdrop-blur-md md:bg-transparent md:backdrop-blur-none">
      <div className="md:fixed md:top-4 md:left-1/2 md:-translate-x-1/2 w-full md:w-auto">
        <div className="p-[2px] md:rounded-full bg-gradient-to-r from-emerald-400 via-cyan-500 to-indigo-500 animate-gradient-x">
          <nav className="bg-gray-900/90 backdrop-blur-md md:rounded-full px-4 md:px-6 py-2.5">
            
            {/* Mobile Header */}
            <div className="flex justify-between items-center md:hidden px-2">
              <a href="#home" className="text-white font-bold text-lg">
                Pradeep.dev
              </a>
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-white p-2"
              >
                <FaBars />
              </button>
            </div>

            {/* Nav Links */}
            <div className={`${isMenuOpen ? "block" : "hidden"} md:block`}>
              <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-1 lg:gap-2 py-4 md:py-0">

                {/* Desktop Logo */}
                <a
                  href="#home"
                  className="hidden md:block text-white font-semibold px-3"
                >
                  Pradeep.dev
                </a>

                {navLinks.map((item) => {
                  const { id, path, icon: Icon, text } = item;
                  return (
                    <a
                      key={id}
                      href={path}
                      onClick={() => setIsMenuOpen(false)}
                      className="px-3 py-2 md:py-1.5 rounded-lg md:rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2 hover:bg-white/10 text-gray-300 hover:text-white"
                    >
                      <Icon
                        className="text-base"
                      />
                      <span>{text}</span>
                    </a>
                  );
                })}

                {/* Social Icons */}
                <div className="flex items-center gap-3 mt-4 md:mt-0 md:ml-3 border-t md:border-t-0 md:border-l border-gray-700 pt-4 md:pt-0 md:pl-4">
                  <a
                    href="https://github.com/prxdeepyxdxv"
                    target="_blank"
                    rel="noreferrer"
                    className="text-gray-300 hover:text-white transition"
                  >
                    <FaGithub size={18} />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/pradeep-yadav90/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-gray-300 hover:text-white transition"
                  >
                    <FaLinkedin size={18} />
                  </a>
                </div>

              </div>
            </div>
          </nav>
        </div>
      </div>

      {/* Gradient Animation */}
      <style>{`
        @keyframes gradient-x {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
        .animate-gradient-x {
          animation: gradient-x 3s linear infinite;
          background-size: 200% 200%;
        }
      `}</style>
    </header>
  );
}