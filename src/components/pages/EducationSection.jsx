import { GraduationCap } from "lucide-react";

const education = [
  {
    institution: "Government College University, Faisalabad",
    degree: "Bachelor of Science in Computer Science",
    duration: "2020 – 2022",
    courses: [
      "Data Structures",
      "OOP",
      "Web Technologies",
      "Database Systems",
      "Software Engineering",
    ],
  },
];

export const EducationSection = () => {
  return (
    <section id="education" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          My{" "}
          <span className="text-blue-400 transition delay-150 ease-in-out hover:translate-y-1 hover:scale-110 hover:text-indigo-500">
            Education
          </span>
        </h2>

        <div className="flex flex-col gap-6">
          {education.map((edu, key) => (
            <div
              key={key}
              className="gradient-border p-6 card-hover transition delay-50"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-blue-400/10 shrink-0">
                  <GraduationCap className="h-7 w-7 text-blue-400" />
                </div>
                <div className="text-left">
                  <h3 className="font-semibold text-xl mb-1">
                    {edu.institution}
                  </h3>
                  <p className="text-blue-400 font-medium mb-1">{edu.degree}</p>
                  <p className="text-muted-foreground text-sm mb-4">
                    {edu.duration}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {edu.courses.map((course, i) => (
                      <span
                        key={i}
                        className="bg-blue-400/10 text-blue-400 px-3 py-1 rounded-full text-sm"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
