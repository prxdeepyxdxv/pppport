import { useState, useEffect } from "react";
import Prism from "prismjs";
import "prismjs/components/prism-javascript";
import "@/assets/css/tomorrow.css";
import PortfolioPage from "@/pages/About/About";

const GridBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
      <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,transparent_0%,black)]">
        <svg width="100%" height="100%" className="absolute inset-0">
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <rect width="40" height="40" fill="none" stroke="white" strokeWidth="0.5" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>
    </div>
  );
};

export default function Hero() {
  const [code] = useState(`
const pradeep = {
  role: "Backend & Distributed Systems Developer",
  techStack: [
    "Java", "C++", "Python", "SQL",
    "gRPC", "PostgreSQL", "Docker", "Linux"
  ],
  currentFocus: [
    "Scalable Systems",
    "System Design",
    "DSA & Problem Solving"
  ],
  achievements: {
    dfs: "Built fault-tolerant DFS with 100% availability",
    performance: "Reduced debugging time by 40%",
  },
  mindset: ["Problem Solver", "Fast Learner", "Team Player"]
};
  `);

  useEffect(() => {
    Prism.highlightAll();
  }, [code]);

  return (
    <main className="bg-[#020617] text-white min-h-screen">
      <section className="min-h-screen flex items-center justify-center relative px-6">
        
        <GridBackground />

        <div className="container mx-auto flex flex-col lg:flex-row items-center justify-between relative z-10">
          
          {/* LEFT */}
          <div className="w-full lg:w-1/2 mb-12 lg:mb-0">

            <span className="text-gray-400 text-sm">
              👋 Welcome to my portfolio
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6 mt-3">
              <span className="text-blue-400">Hello</span>
              <br />
              I&apos;m <span className="text-blue-400">Pradeep Yadav</span>
            </h1>

            <div className="mb-6">
              <span className="text-xl text-blue-400 font-medium">
                Backend Developer
              </span>
            </div>

            <p className="text-lg text-gray-300 max-w-xl mb-8">
              I build scalable backend systems and distributed applications.
              Recently developed a fault-tolerant Distributed File System using 
              <span className="text-blue-400"> gRPC, PostgreSQL, and Docker</span>, 
              ensuring high availability and performance. 
              Passionate about solving complex problems using efficient algorithms 
              and system design.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <a
                href="https://github.com/prxdeepyxdxv"
                target="_blank"
                className="px-6 py-3 bg-blue-500 rounded-lg hover:bg-blue-600 transition"
              >
                🚀 View Projects
              </a>

              <a
                href="/resume.pdf"
                className="px-6 py-3 border border-gray-600 rounded-lg hover:bg-gray-800 transition"
              >
                📄 Resume
              </a>

              <a
                href="https://www.linkedin.com/in/pradeep-yadav90/"
                target="_blank"
                className="px-6 py-3 border border-gray-600 rounded-lg hover:bg-gray-800 transition"
              >
                💼 LinkedIn
              </a>
            </div>
          </div>

          {/* RIGHT CODE */}
          <div className="w-full lg:w-1/2">
            <div className="bg-[#091121] rounded-lg p-4 border border-gray-800">
              <div className="flex gap-2 mb-3">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>

              <pre className="language-javascript text-sm overflow-x-auto">
                <code className="language-javascript">{code}</code>
              </pre>
            </div>
          </div>

        </div>
      </section>

      <PortfolioPage />
    </main>
  );
}