"use client";

import { useIntersectionObserver } from "@/hooks/use-intersection-observer";

const Experience = () => {
  const { elementRef, isVisible } = useIntersectionObserver();

  const experiences = [
    {
      title: "Full Stack Developer",
      company: "FilmyAI",
      period: "Oct 2024 - Present",
      description: "Full-stack work across Java APIs, React and Gen AI.",
      achievements: [
        "Developed 5+ Java Spring Boot REST APIs with JWT auth and validation, documented with Swagger",
        "Integrated PostgreSQL via JPA and Hibernate, cutting API latency by 35%",
        "Introduced GraphQL alongside REST for schema-based data fetching",
        "Built a RAG chatbot with LangChain, OpenAI GPT and vector embeddings",
        "Led the React codebase's migration to TypeScript",
      ],
    },
    {
      title: "Front-End Developer",
      company: "Disaster Accountability Project",
      period: "May 2025 - Present",
      description: "React and TypeScript front end, remote.",
      achievements: [
        "Delivered 4+ React management modules with CRUD, localization, form validation and role-based access control",
        "Wrote automated Cypress tests in TypeScript",
        "Partnered with designers on a shared library of 8+ reusable React components",
        "Documented shared components in Storybook",
      ],
    },
    {
      title: "Frontend Developer",
      company: "Showcase",
      period: "Aug 2024 - Oct 2024",
      description: "Dashboards and forms in React.",
      achievements: [
        "Prototyped Figma mockups and built 15+ responsive React components",
        "Added Redux and API middleware, cutting average load times from 3.2s to 1.9s",
        "Set up CI/CD pipelines with Jenkins and Docker, deploying to Kubernetes",
      ],
    },
    {
      title: "Full Stack Developer",
      company: "Flymax Multi Services",
      period: "Aug 2022 - Jul 2023",
      description: "E-commerce and careers portal work.",
      achievements: [
        "Deployed a React/Node.js e-commerce platform on AWS with cart, checkout and auth",
        "Resolved 10+ critical bugs in the careers portal through better validation and error handling",
      ],
    },
    {
      title: "Full Stack Developer",
      company: "Solar Secure Solutions",
      period: "Jun 2021 - Jun 2022",
      description: "Backend APIs, data analysis and security.",
      achievements: [
        "Optimized REST APIs and MySQL queries, cutting response time from 4.2s to 2.7s",
        "Analyzed 10K+ transactions with Python, Pandas and NumPy to find purchasing patterns",
        "Enforced Spring Security and JUnit unit tests at 80% coverage",
      ],
    },
  ];

  return (
    <section
      id="experience"
      ref={elementRef as React.RefObject<HTMLElement>}
      className={`section-padding bg-secondary/30 transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-gradient-start to-gradient-end mx-auto rounded-full" />
        </div>
        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className={`bg-card border border-border rounded-xl p-6 card-hover transition-all duration-500 group ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
              }`}
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4 gap-2">
                <div>
                  <h3 className="font-display text-xl font-semibold mb-1">{exp.title}</h3>
                  <p className="text-primary font-medium">{exp.company}</p>
                </div>
                <span className="text-sm text-muted-foreground font-medium">{exp.period}</span>
              </div>
              <p className="text-muted-foreground mb-4 text-sm">{exp.description}</p>
              <ul className="space-y-2">
                {exp.achievements.map((achievement, achievementIndex) => (
                  <li
                    key={achievementIndex}
                    className={`flex items-start text-sm text-muted-foreground transition-all duration-500 hover:text-foreground hover:translate-x-2 ${
                      isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-5'
                    }`}
                    style={{ transitionDelay: `${(index * 0.1) + (achievementIndex * 0.1)}s` }}
                  >
                    <span className="text-primary mr-2 mt-1 transition-transform duration-300 group-hover:scale-150">▹</span>
                    <span className="transition-all duration-300">{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;


