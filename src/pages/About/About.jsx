import HeroImg from "@/assets/images/ppp.jpeg";

export default function About() {
  return (
    <section id="about" className="py-16 md:py-32 text-white bg-[#04081A]">
      <div className="mx-auto max-w-5xl space-y-8 px-6 md:space-y-16">
        <h2 className="relative z-10 max-w-xl text-4xl font-medium lg:text-5xl">
          Software Developer | Distributed Systems Enthusiast
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 md:gap-12 lg:gap-24">
          
          {/* Image Section */}
          <div className="relative mb-6 sm:mb-0">
            <div className="bg-linear-to-b relative rounded-2xl p-px from-zinc-300 to-transparent">
              <img
                src={HeroImg}
                className="rounded-[15px] shadow block w-full h-auto max-w-[1400px]"
                alt="profile"
                width={1400}
                height={1078}
                style={{ minHeight: "400px" }}
              />
            </div>
          </div>

          {/* Text Section */}
          <div className="relative space-y-4">
            <p>
              Hello! I&apos;m <strong>Pradeep Yadav</strong>, a Computer Science student at Lovely Professional University with a strong foundation in 
              <strong> Java, C++, Python, and SQL</strong>. I&apos;m passionate about building scalable backend systems and solving complex problems using efficient algorithms.
            </p>

            <p>
              I developed a <strong>Fault-Tolerant Distributed File System</strong> using 
              <strong> Python, C++, gRPC, and PostgreSQL</strong>, improving file retrieval performance through optimized chunk distribution and replication across multiple nodes. 
              The system ensured high reliability with <strong>100% data availability during node failures</strong>.
            </p>

            <p>
              I also integrated <strong>Prometheus and Grafana</strong> for real-time monitoring, improving observability and reducing debugging time significantly. 
              Additionally, I have experience building responsive web applications with optimized performance and engaging UI/UX.
            </p>

            <p>
              I actively strengthen my problem-solving skills through <strong>Data Structures and Algorithms</strong>, focusing on writing clean, efficient, and production-ready code.
            </p>

            {/* Quote */}
            <div className="pt-6">
              <blockquote className="border-l-4 border-gray-300 pl-4">
                <p>
                  I am a solution-oriented developer with an agile mindset, focused on building reliable systems and scalable software solutions that solve real-world problems.
                </p>

                <div className="mt-6 space-y-2">
                  <cite className="block font-medium">
                    Pradeep Yadav
                  </cite>
                  <span>
                    B.Tech CSE Student | Backend & Distributed Systems Developer
                  </span>
                </div>
              </blockquote>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}