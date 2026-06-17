import { Code, User } from "lucide-react";
import { Briefcase } from "lucide-react";

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 relative">
      {" "}
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          About <span className="text-blue-400 transition delay-150 ease-in-out hover:translate-y-1 hover:scale-110 hover:text-indigo-500 "> Me</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">
              Frontend Developer | React JS & React Native Specialist
            </h3>

            <p className="text-muted-foreground ">
              Hi, I'm Ali Raza, a Front-End Developer with 3+ years of experience in building responsive, scalable, and user-friendly web applications. I specialize in React.js, Redux Toolkit, REST API Integration, Formik, Yup, and modern JavaScript technologies.
            </p>

            <p className="text-muted-foreground">
              Currently, I am working at Genius Mind Zone (GMZ), where I contribute to large-scale educational platforms and mobile applications. I am passionate about creating clean, efficient, and maintainable code while delivering seamless user experiences across web and mobile platforms.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
              <a href="#contact" className="cosmic-button bg-blue-400 font-bold transition delay-150 ease-in-out hover:translate-y-1 hover:scale-110 hover:bg-indigo-500 hover:shadow-[0px_0px_25px_0px_rgba(124,134,225,1)]">
                {" "}
                Get In Touch
              </a>

              {/* <a
                href=""
                className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-blue-400/10 transition-colors duration-300"
              >
                Download CV
              </a> */}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <div className="gradient-border p-6 card-hover transition delay-50">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-blue-400/10">
                  <Code className="h-7 w-7 text-blue-400" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg"> Web Development</h4>
                  <p className="text-muted-foreground">
                    Creating responsive websites and web applications with
                    modern frameworks.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover transition delay-50">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-blue-400/10">
                  <User className="h-7 w-7 text-blue-400" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">Mobile Application Development</h4>
                  <p className="text-muted-foreground">
                    Building cross-platform mobile applications with React Native and seamless user experiences.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-blue-400/10">
                  <Briefcase className="h-7 w-7 text-blue-400" />
                </div>

                <div className="text-left">
                  <h4 className="font-semibold text-lg">API Integration</h4>
                  <p className="text-muted-foreground">
                    Connecting applications with RESTful APIs and managing efficient data flow between frontend and backend systems.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
