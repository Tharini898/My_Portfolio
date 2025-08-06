import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { type Project } from "@shared/schema";
import ProjectCard from "./project-card";
import CodeModal from "./code-modal";

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedFilter, setSelectedFilter] = useState<string>("All Projects");

  const { data: projects = [], isLoading } = useQuery<Project[]>({
    queryKey: ["/api/projects"],
  });

  const filters = ["All Projects", "Beginner", "Intermediate", "Advanced"];

  const filteredProjects = projects.filter(project => {
    if (selectedFilter === "All Projects") return true;
    return project.difficulty === selectedFilter;
  });

  const handleViewCode = (project: Project) => {
    setSelectedProject(project);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
  };

  if (isLoading) {
    return (
      <section id="projects" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-pulse space-y-4">
              <div className="h-8 bg-slate-200 rounded w-1/3 mx-auto"></div>
              <div className="h-4 bg-slate-200 rounded w-2/3 mx-auto"></div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="projects" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">
            100 Days of Python Projects
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-8 text-balance">
            Interactive Python projects that you can try right in your browser
          </p>
          
          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-4">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedFilter === filter
                    ? "bg-primary text-primary-foreground"
                    : "bg-white text-slate-600 border border-slate-300 hover:bg-slate-50"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-in">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              onViewCode={handleViewCode}
              style={{ animationDelay: `${index * 0.1}s` }}
            />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-600">No projects found for the selected filter.</p>
          </div>
        )}

        {/* Load More Button (placeholder for pagination) */}
        {filteredProjects.length > 0 && (
          <div className="text-center mt-12">
            <button className="btn-primary">
              Load More Projects
            </button>
          </div>
        )}
      </div>

      {/* Code Modal */}
      {selectedProject && (
        <CodeModal
          project={selectedProject}
          onClose={handleCloseModal}
        />
      )}
    </section>
  );
}
