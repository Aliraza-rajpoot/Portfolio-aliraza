import { ArrowRight, Github, } from "lucide-react";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Ilmiya Platform",
    description: "Developed a complete educational management platform frontend using React.js. Built dashboards, student management systems, dynamic forms, and integrated multiple APIs while ensuring responsive and scalable architecture.",
    image: "https://placehold.co/600x400/0f172a/60a5fa?text=Ilmiya+Platform",
    tags: ["React.js", "Redux Toolkit", "Tailwind CSS", "Formik/Yup", "REST APIs"],
    src: [
      "https://img.shields.io/badge/React-%2320232a.svg?logo=react&logoColor=%2361DAFB",
      "https://img.shields.io/badge/Redux-764ABC?logo=redux&logoColor=fff",
      "https://img.shields.io/badge/Tailwind%20CSS-%2338B2AC.svg?logo=tailwind-css&logoColor=white",
      "https://img.shields.io/badge/Formik%20%2F%20Yup-172B4D?style=flat",
      "https://img.shields.io/badge/REST%20API-FF6C37?logo=postman&logoColor=white",
    ],
    // demoUrl: "#",
    githubUrl: "https://github.com/aliraza-rajpoot",
  },
  {
    id: 2,
    title: "Coinvest App",
    description:
      "Developed a modern investment mobile application available on the Play Store, with responsive UI, API integration, state management, and performance optimization for a seamless user experience.",
    image: "https://placehold.co/600x400/0f172a/60a5fa?text=Coinvest+App",
    tags: ["React Native", "Redux Toolkit", "REST APIs"],
    src: [
      "https://img.shields.io/badge/React%20Native-%2320232a.svg?logo=react&logoColor=%2361DAFB",
      "https://img.shields.io/badge/Redux-764ABC?logo=redux&logoColor=fff",
      "https://img.shields.io/badge/REST%20API-FF6C37?logo=postman&logoColor=white",
    ],
    demoUrl: "#",
    githubUrl: "https://github.com/aliraza-rajpoot",
  },
  {
    id: 3,
    title: "Textile Guru",
    description:
      "Built mobile application interfaces and reusable components for a textile business management app while integrating APIs and improving application usability and performance.",
    image: "https://placehold.co/600x400/0f172a/60a5fa?text=Textile+Guru",
    tags: ["React Native"],
    src: [
      "https://img.shields.io/badge/React%20Native-%2320232a.svg?logo=react&logoColor=%2361DAFB",
    ],
    // demoUrl: "#",
    githubUrl: "https://github.com/aliraza-rajpoot",
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Featured
          <span className="text-blue-400 transition delay-100 easy-in-out hover:translate-y-1 hover:scale=110 hover:text-indigo-500"> Projects </span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          A selection of my work spanning web and mobile development — from
          large-scale React.js platforms to cross-platform React Native apps,
          built with a focus on performance, clean architecture, and real-world
          usability.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, key) => (
            <div
              key={key}
              className="group bg-card rounded-lg overflow-hidden card-hover transition delay-100 ease-in-out hover:translate-y-1 hover:scale-101"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-75"
                />
              </div>

              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.src.map((src, index) => (
                    <img key={index} src={src} alt={project.tags[index]} />
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-1"> {project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>
                <div className="flex justify-between items-center">
                  <div className="flex space-x-3">
                    {/* External Link */}
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <ExternalLink size={20} />
                    </a>

                    {/* GitHub Link */}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-blue-400 transition-colors duration-300"
                    >
                      <Github size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            className="bg-blue-400 cosmic-button w-fit flex items-center mx-auto gap-2 transition delay-100 easy-in-out hover:translate-y-1 hover:scale-110 hover:bg-indigo-400"
            target="_blank"
            href="https://github.com/aliraza-rajpoot"
          >
            Check My Github <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};
