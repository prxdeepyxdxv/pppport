import { Code2, Database, Activity } from "lucide-react";
import PropTypes from "prop-types";

const ExperienceCard = ({
  title,
  company,
  period,
  description,
  details = [],
  icon: Icon,
  tech = [],
}) => (
  <div className="group relative overflow-hidden transform hover:-translate-y-2 transition-all duration-300">
    <div className="absolute inset-0 backdrop-blur-lg bg-white/5 rounded-lg" />

    <div className="absolute -inset-[2px] bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-500" />

    <div className="relative bg-gray-900/90 rounded-lg p-8 h-full border border-gray-800/50 shadow-xl backdrop-blur-xl">
      <div className="mb-6">
        <Icon className="w-12 h-12 text-cyan-400" />
      </div>

      <div className="space-y-3">
        <h3 className="text-xl font-bold text-white">{title}</h3>

        <div className="flex justify-between text-gray-300">
          <span className="text-blue-400">{company}</span>
          <span className="text-sm">{period}</span>
        </div>

        <p className="text-gray-300 border-l-4 border-blue-500/50 pl-4 mt-4">
          {description}
        </p>

        {/* Tech Stack */}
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

        {details.length > 0 && (
          <ul className="list-disc list-inside text-gray-300 mt-4 space-y-2">
            {details.map((detail, idx) => (
              <li key={idx} className="text-sm">
                {detail}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  </div>
);

ExperienceCard.propTypes = {
  title: PropTypes.string.isRequired,
  company: PropTypes.string.isRequired,
  period: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  details: PropTypes.array,
  icon: PropTypes.elementType.isRequired,
  tech: PropTypes.array,
};

const ExperienceSection = () => {
  const experiences = [
    {
      icon: Database,
      title: "Distributed Systems Developer",
      company: "Academic Project (DFS)",
      period: "Mar 2025 - May 2025",
      description:
        "Engineered a fault-tolerant Distributed File System with focus on scalability, reliability, and high availability.",
      tech: ["Python", "C++", "gRPC", "PostgreSQL", "Docker"],
      details: [
        "Designed chunk distribution & replication across 3+ nodes, improving file retrieval performance",
        "Ensured 100% data availability during node failures through fault-tolerant architecture",
        "Built metadata & storage coordination services using gRPC",
        "Integrated Prometheus & Grafana for real-time monitoring, reducing debugging time by 40%",
      ],
    },
    {
      icon: Code2,
      title: "Frontend & Web Developer",
      company: "Environmental Studies Platform",
      period: "Jul 2024 - Aug 2024",
      description:
        "Developed a responsive educational web platform with focus on performance and user engagement.",
      tech: ["HTML", "CSS", "JavaScript"],
      details: [
        "Increased user engagement by 35% through interactive modules",
        "Implemented data visualizations and eco-learning features",
        "Optimized performance, reducing page load time by 40%",
      ],
    },
    {
      icon: Activity,
      title: "DSA & Problem Solving Trainee",
      company: "Professional Training Program",
      period: "Jun 2025 - Jul 2025",
      description:
        "Strengthened problem-solving and algorithmic thinking through intensive DSA training.",
      tech: ["Java", "DSA", "Algorithms"],
      details: [
        "Practiced advanced data structures and algorithm optimization",
        "Solved real-world coding problems with focus on time & space complexity",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#04081A] relative overflow-hidden pt-32 pb-20">
      <div className="relative container mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent">
            Engineering Experience
          </h2>
          <p className="text-gray-400 mt-4">
            Hands-on experience in building scalable systems, web applications, and solving complex problems
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {experiences.map((exp, index) => (
            <ExperienceCard key={index} {...exp} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExperienceSection;