import { useQuery } from "@tanstack/react-query";
import { type Experience } from "@shared/schema";

export default function ExperienceSection() {
  const { data: experiences = [] } = useQuery<Experience[]>({
    queryKey: ["/api/experiences"],
  });

  const workExperiences = experiences.filter(exp => exp.type === "experience");
  const education = experiences.filter(exp => exp.type === "education");

  return (
    <section id="experience" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">
            Experience & Education
          </h2>
          <p className="text-xl text-slate-600 text-balance">
            My journey in technology and continuous learning
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Experience Timeline */}
          <div className="animate-slide-up">
            <h3 className="text-2xl font-semibold text-slate-800 mb-8">
              Professional Experience
            </h3>
            <div className="space-y-8">
              {workExperiences.map((experience, index) => (
                <div
                  key={experience.id}
                  className="experience-timeline animate-bounce-in"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className="experience-item bg-slate-50 p-6 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-slate-800">
                        {experience.title}
                      </h4>
                      <span className="text-sm text-slate-500">
                        {experience.period}
                      </span>
                    </div>
                    <p className="text-primary text-sm mb-3">
                      {experience.company}
                    </p>
                    <p className="text-slate-600 text-sm">
                      {experience.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education Timeline */}
          <div className="animate-slide-up" style={{ animationDelay: "0.3s" }}>
            <h3 className="text-2xl font-semibold text-slate-800 mb-8">
              Education & Certifications
            </h3>
            <div className="space-y-8">
              {education.map((item, index) => (
                <div
                  key={item.id}
                  className="experience-timeline animate-bounce-in"
                  style={{ animationDelay: `${(index + 1) * 0.2}s` }}
                >
                  <div className="experience-item bg-slate-50 p-6 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-slate-800">
                        {item.title}
                      </h4>
                      <span className="text-sm text-slate-500">
                        {item.period}
                      </span>
                    </div>
                    <p className="accent-green text-sm mb-3">
                      {item.company}
                    </p>
                    <p className="text-slate-600 text-sm mb-3">
                      {item.description}
                    </p>
                    {item.isActive && (
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div className="bg-accent-green h-2 rounded-full" style={{ width: "23%" }}></div>
                      </div>
                    )}
                    {item.isActive && (
                      <p className="text-xs text-slate-500 mt-2">
                        Progress: 23/100 days completed
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
