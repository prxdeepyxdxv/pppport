import { motion } from "framer-motion";
import PropTypes from "prop-types";

// ✅ Generate working image using project name
const getImage = (title) => {
  return `https://picsum.photos/600/400?random=${encodeURIComponent(title)}`;
};

const projects = [
  {
    title: "Distributed Systems",
    subtitle: "Fault-Tolerant Distributed File System",
    description:
      "Engineered a scalable distributed file system with high availability and fault tolerance.",
    tech: ["Python", "C++", "gRPC", "PostgreSQL", "Docker"],
    githubLink:
      "https://github.com/prxdeepyxdxv/Distributed-File-System-main",
    featured: true,
    details: [
      "Achieved 100% data availability during node failures",
      "Optimized chunk distribution across 3+ nodes",
      "Built metadata & storage coordination using gRPC",
      "Integrated Prometheus & Grafana",
    ],
  },
  {
    title: "Environmental Studies",
    subtitle: "Interactive Learning Platform",
    description:
      "Built an interactive educational platform with focus on performance and engagement.",
    tech: ["HTML", "CSS", "JavaScript"],
    githubLink:
      "https://github.com/prxdeepyxdxv/Environmental-Studies-Website-main",
    details: [
      "Improved engagement by 35%",
      "Added interactive modules",
      "Reduced load time by 40%",
    ],
  },
  {
    title: "DSA Practice",
    subtitle: "Algorithms & Problem Solving",
    description:
      "Practiced advanced data structures and algorithms.",
    tech: ["Java", "DSA"],
    githubLink: "https://github.com/prxdeepyxdxv",
    details: [
      "Solved real-world problems",
      "Optimized complexity",
    ],
  },
];

export default function Projects() {
  return (
    <main className="bg-[#04081A] text-white py-20">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold">Projects</h2>
        <p className="text-gray-400 mt-3">
          My work based on real-world development
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-4 space-y-10">
        {projects.map((project, i) => (
          <Card key={i} {...project} />
        ))}
      </div>
    </main>
  );
}

function Card({
  title,
  subtitle,
  description,
  githubLink,
  details = [],
  tech = [],
  featured,
}) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      className={`rounded-2xl overflow-hidden shadow-xl flex flex-col md:flex-row ${
        featured ? "border-2 border-blue-500" : "bg-zinc-900"
      }`}
    >
      {/* ✅ IMAGE FIXED */}
      <div className="relative w-full md:w-1/2 h-[250px] md:h-[350px]">
        <img
          src={getImage(title)}
          alt={title}
          className="w-full h-full object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h2 className="text-white text-xl md:text-2xl font-bold">
            {title}
          </h2>
        </div>
      </div>

      {/* Content */}
      <div className="w-full md:w-1/2 p-6 flex flex-col justify-between">
        <div>
          <p className="text-blue-400 text-sm mb-2">{subtitle}</p>

          <p className="text-gray-400 text-sm">{description}</p>

          {/* Tech */}
          <div className="flex flex-wrap gap-2 mt-3">
            {tech.map((t, i) => (
              <span
                key={i}
                className="px-2 py-1 text-xs rounded bg-purple-500/10 text-purple-300"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Details */}
          <ul className="text-sm text-gray-300 mt-3 space-y-2">
            {details.map((item, index) => (
              <li key={index}>• {item}</li>
            ))}
          </ul>
        </div>

        <div className="mt-4">
          <a
            href={githubLink}
            target="_blank"
            rel="noreferrer"
            className="text-blue-400 text-sm hover:underline"
          >
            🔗 View Code
          </a>
        </div>
      </div>
    </motion.div>
  );
}

Card.propTypes = {
  title: PropTypes.string,
  subtitle: PropTypes.string,
  description: PropTypes.string,
  githubLink: PropTypes.string,
  details: PropTypes.array,
  tech: PropTypes.array,
  featured: PropTypes.bool,
};