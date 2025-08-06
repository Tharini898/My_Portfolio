import { useQuery } from "@tanstack/react-query";
import { ExternalLink, Github } from "lucide-react";

export default function HeroSection() {
  const { data: progress } = useQuery({
    queryKey: ["/api/progress"],
  });

  return (
    <section id="home" className="pt-20 pb-16 hero-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-up">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-800 mb-6">
              Hi, I'm <span className="text-primary">Bavatharini</span>
            </h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed text-balance">
              A Data Analyst with expertise in Python, SQL, and machine learning, currently pursuing{" "}
              <span className="font-semibold text-primary">MSc in Data Science</span> and completing the{" "}
              <span className="font-semibold text-primary">100 Days of Python Challenge</span>.
              Building interactive projects and sharing the learning experience.
            </p>
            <div className="flex flex-wrap gap-4 mb-8">
              <button
                onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                className="btn-primary"
              >
                View Projects
              </button>
              <a
                href="https://www.linkedin.com/in/bavatharini-gokulanandan-81b761191/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary inline-flex items-center gap-2"
              >
                <ExternalLink size={16} />
                LinkedIn
              </a>
            </div>
            
            {/* Progress Card */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 animate-bounce-in">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-slate-800">100 Days of Python Progress</h3>
                <span className="text-sm text-slate-500">
                  {progress?.progressPercentage || 0}%
                </span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-3">
                <div
                  className="progress-bar h-3 rounded-full transition-all duration-1000 delay-500"
                  style={{ width: `${progress?.progressPercentage || 0}%` }}
                ></div>
              </div>
              <p className="text-sm text-slate-600 mt-2">
                Day <span className="font-medium">{progress?.currentDay || 0}</span> of 100 completed
              </p>
            </div>
          </div>
          
          <div className="lg:text-right animate-fade-in">
            <img
              src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
              alt="Software developer workspace"
              className="rounded-2xl shadow-2xl w-full h-auto max-w-lg mx-auto lg:mx-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
