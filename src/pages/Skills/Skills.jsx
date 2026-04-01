import PropTypes from "prop-types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code2, Database, Cpu, Wrench } from "lucide-react";
import { FaJava, FaPython, FaGitAlt, FaLinux } from "react-icons/fa";
import {
  SiCplusplus,
  SiJavascript,
  SiMysql,
  SiMongodb,
  SiDocker,
} from "react-icons/si";
import { TbBrandVscode } from "react-icons/tb";

const SkillCard = ({ icon: Icon, title, skills, color }) => (
  <Card className="bg-gray-900/80 border-gray-700 hover:scale-[1.02] transition-all duration-300">
    <CardContent className="p-6">
      <div className="flex items-center gap-4 mb-6">
        <div className={`p-3 rounded-xl bg-gray-800/50 ${color}`}>
          <Icon className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold text-white">{title}</h3>
      </div>

      <div className="flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <Badge
            key={index}
            className="bg-gray-800 text-gray-200 border-gray-600 flex items-center gap-2 px-3 py-1"
          >
            {skill.icon}
            {skill.name}
          </Badge>
        ))}
      </div>
    </CardContent>
  </Card>
);

SkillCard.propTypes = {
  icon: PropTypes.elementType.isRequired,
  title: PropTypes.string.isRequired,
  skills: PropTypes.array.isRequired,
  color: PropTypes.string.isRequired,
};

const SkillsSection = () => {
  const skillCategories = [
    {
      icon: Cpu,
      title: "Backend & Core Programming",
      color: "text-blue-400",
      skills: [
        { name: "Java", icon: <FaJava /> },
        { name: "C++", icon: <SiCplusplus /> },
        { name: "Python", icon: <FaPython /> },
        { name: "C", icon: <SiCplusplus /> },
        { name: "SQL", icon: <SiMysql /> },
      ],
    },
    {
      icon: Database,
      title: "Databases & Storage",
      color: "text-green-400",
      skills: [
        { name: "MySQL", icon: <SiMysql /> },
        { name: "MongoDB", icon: <SiMongodb /> },
        { name: "PostgreSQL", icon: <SiMysql /> },
      ],
    },
    {
      icon: Code2,
      title: "Web & Frontend",
      color: "text-purple-400",
      skills: [
        { name: "JavaScript", icon: <SiJavascript /> },
        { name: "HTML", icon: <TbBrandVscode /> },
        { name: "CSS", icon: <TbBrandVscode /> },
      ],
    },
    {
      icon: Wrench,
      title: "Tools & Platforms",
      color: "text-yellow-400",
      skills: [
        { name: "Git & GitHub", icon: <FaGitAlt /> },
        { name: "Docker", icon: <SiDocker /> },
        { name: "Linux (Ubuntu/CLI)", icon: <FaLinux /> },
        { name: "VS Code", icon: <TbBrandVscode /> },
        { name: "IntelliJ", icon: <TbBrandVscode /> },
        { name: "Jira", icon: <TbBrandVscode /> },
        { name: "Selenium", icon: <TbBrandVscode /> },
      ],
    },
  ];

  return (
    <main className="text-white min-h-screen bg-[#04081A]">
      <section className="container mx-auto px-4 py-16">
        
        {/* Heading */}
        <h2 className="text-4xl font-bold text-center mb-4">
          Technical Skills
        </h2>
        <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
          Strong foundation in backend development, distributed systems, and problem-solving with hands-on experience in building scalable applications.
        </p>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => (
            <SkillCard key={index} {...category} />
          ))}
        </div>
      </section>
    </main>
  );
};

export default SkillsSection;