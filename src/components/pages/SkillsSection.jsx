import { useState } from "react";
import { cn } from "@/lib/utils";

const skill = [
  // Frontend
  { name: "JavaScript (ES6+)", category: "frontend", src: "https://i.icoziv.workers.dev/icons?i=js", alt: "JavaScript" },
  { name: "React.js", category: "frontend", src: "https://i.icoziv.workers.dev/icons?i=reactjs", alt: "React.js" },
  { name: "Next.js 14", category: "frontend", src: "https://i.icoziv.workers.dev/icons?i=nextjs", alt: "Next.js" },
  { name: "TypeScript", category: "frontend", src: "https://i.icoziv.workers.dev/icons?i=ts", alt: "TypeScript" },
  { name: "Tailwind CSS", category: "frontend", src: "https://i.icoziv.workers.dev/icons?i=tailwindcss", alt: "Tailwind CSS" },
  { name: "Formik / Yup", category: "frontend", src: "https://img.shields.io/badge/Formik%20%2F%20Yup-172B4D?style=for-the-badge", alt: "Formik/Yup" },
  { name: "React Native", category: "frontend", src: "https://i.icoziv.workers.dev/icons?i=reactjs", alt: "React Native" },

  // State Management & API
  { name: "Redux Toolkit", category: "backend", src: "https://repository-images.githubusercontent.com/347723622/92065800-865a-11eb-9626-dff3cb7fef55", alt: "Redux Toolkit" },
  // { name: "Zustand", category: "backend", src: "https://img.shields.io/badge/Zustand-443E38?style=for-the-badge", alt: "Zustand" },
  { name: "Context API", category: "backend", src: "https://i.icoziv.workers.dev/icons?i=reactjs", alt: "Context API" },
  { name: "RESTful APIs", category: "backend", src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8hWfU-Z85XiirIPpK3z3pSEiz31V5zX_xIQ&s", alt: "REST APIs" },
  { name: "Axios", category: "backend", src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNaD9W1tC3OIF6YQ1hSGn0yxJEwn7vQukuoQ&s", alt: "Axios" },
  { name: "Async/Await", category: "backend", src: "https://spicycookie.me/static/b1416ca58a204777ab2881ee521f9769/e1953/asyncawait_cover.png", alt: "Async/Await" },

  // Tools
  { name: "Git / GitHub", category: "tools", src: "https://i.icoziv.workers.dev/icons?i=git,github", alt: "Git/GitHub" },
  { name: "Monorepo", category: "tools", src: "https://img.shields.io/badge/Monorepo-0F172A?style=for-the-badge", alt: "Monorepo" },
  // { name: "Agile / Scrum", category: "tools", src: "https://img.shields.io/badge/Agile%20%2F%20Scrum-0052CC?style=for-the-badge&logo=jira&logoColor=white", alt: "Agile/Scrum" },
];


const categories = ["all", "frontend", "backend", "tools"];

export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSkills = skill.filter(
    (skill) => activeCategory === "all" || skill.category === activeCategory
  );
  return (
    <section id="skills" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          My <span className="text-blue-400 transition-all delay-75 easy-in-out hover:translate-y-1 hover:scale-110 hover:text-indigo-500"> Skills</span>
        </h2>

        <div className="flex flex-wrap justify-center gap-4 mb-12 ">
          {categories.map((category, key) => (
            <button
              key={key}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-5 py-2 font-bold rounded-full transition-colors duration-300 capitalize ",
                activeCategory === category
                  ? "bg-blue-400 text-primary-foreground"
                  : "bg-secondary/70 text-forefround hover:bd-secondary"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, key) => (
            <div
              key={key}
              className="bg-card p-6 rounded-lg shadow-xs card-hover justify-center transition delay-50"
            >
              <div className="flex justify-center">
                <img src={skill.src} alt={skill.alt} className="h-12 w-auto max-w-full object-contain"/>
              </div>
              <div className="text-center mb-4 ">
                <h3 className="font-semibold text-lg mt-4"> {skill.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
