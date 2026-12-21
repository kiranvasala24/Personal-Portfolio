"use client";

import { useIntersectionObserver } from "@/hooks/use-intersection-observer";

const About = () => {
  const { elementRef, isVisible } = useIntersectionObserver();

  return (
    <section
      id="about"
      ref={elementRef as React.RefObject<HTMLElement>}
      className={`section-padding transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <h2 className={`font-display text-4xl md:text-5xl font-bold mb-4 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            About <span className="gradient-text">Me</span>
          </h2>
          <div className={`w-24 h-1 bg-gradient-to-r from-gradient-start to-gradient-end mx-auto rounded-full transition-all duration-700 ${
            isVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
          }`} style={{ transitionDelay: '0.2s' }} />
        </div>
        <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
          <p className={`transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
          }`} style={{ transitionDelay: '0.1s' }}>
            I’m a Full Stack Software Engineer with 3+ years building web apps and APIs in TypeScript, React, Java (Spring Boot) and Python, including Gen AI features.
          </p>
          <p className={`transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
          }`} style={{ transitionDelay: '0.2s' }}>
            I completed my M.S. in Computer Science at <span className="text-foreground font-semibold hover:text-primary transition-colors cursor-default">Pace University</span> in May 2025 (GPA 3.74).
          </p>
          <p className={`transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
          }`} style={{ transitionDelay: '0.3s' }}>
            I currently work at FilmyAI and the Disaster Accountability Project, shipping REST and GraphQL APIs, React components and automated tests. My toolkit includes TypeScript, React, Next.js, Spring Boot, PostgreSQL, Docker and AWS.
          </p>
          <p className={`transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
          }`} style={{ transitionDelay: '0.4s' }}>
            I also build with AI: a RAG chatbot using LangChain and OpenAI, and Caregiver Agent, a secure AI agent that was a winner at the Auth0 Hackathon (2,880+ participants).
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;


