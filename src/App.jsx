import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Section from "./components/Section";
import Grid from "./components/Grid";
import Contact from "./components/Contact";
import useReveal from "./hooks/useReveal";
import Resume from "./components/Resume";

export default function App() {
  useReveal();

  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "dark"
  );

  useEffect(() => {
    document.body.classList.remove("dark", "light");
    document.body.classList.add(theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <>
      <Navbar theme={theme} setTheme={setTheme} />

      <main>
        <Hero />

        <Section id="about" title="About Me">
          Hi, I'm Bikesh Kumar Mondal, a final-year B.Tech CSE student and aspiring Software Developer. I specialize in Java and Full-Stack Web Development using React.js, Node.js, Express.js, and MySQL. I enjoy creating responsive web applications, solving coding challenges, and continuously learning new technologies to build innovative digital solutions.
        </Section>

        <Section id="skills" title="Skills">
          <Grid
            items={[
              "Java",
              "HTML5",
              "CSS3",
              "Tailwind CSS",
              "JavaScript",
              "Node.js",
              "Next.js",
              "React.js",
              "ShadCNUI",
              "MongoDB",
            ]}
          />
        </Section>

        <Section id="tools" title="Tools & Technologies">
          <Grid items={["VS Code", "Postman", "MS Office", "GitHub"]} />
        </Section>

        <Section id="projects" title="Projects">
          <Grid
            projects={[
              {
                title: "Portfolio Website",
                desc: "Premium dark themed portfolio built with React",
              },
              
              {
                title: "AssistAi",
              desc: "AI ChatBot using GenAI",
                                        },
                 {
                                          title: "AI Expense Tracker (Progressive Web App)",
                                          desc: "A PWA that uses AI to track and manage expenses,providing insights and budgeting tips based on spending patterns.",
                                        }
            ]}
          />
        </Section>
<Resume />
<Contact />

       
      </main>

      <footer>© 2025 Bikesh Kumar Mondal</footer>
    </>
  );
}
