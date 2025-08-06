import { useState } from "react";
import { Play, Code, Share, Clock, CheckCircle, Calendar } from "lucide-react";
import { type Project } from "@shared/schema";

interface ProjectCardProps {
  project: Project;
  onViewCode: (project: Project) => void;
  style?: React.CSSProperties;
}

export default function ProjectCard({ project, onViewCode, style }: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const getStatusIcon = () => {
    switch (project.status) {
      case "Completed":
        return <CheckCircle size={16} />;
      case "In Progress":
        return <Clock size={16} />;
      case "Planned":
        return <Calendar size={16} />;
      default:
        return null;
    }
  };

  const getStatusClass = () => {
    switch (project.status) {
      case "Completed":
        return "status-completed";
      case "In Progress":
        return "status-in-progress";
      case "Planned":
        return "status-planned";
      default:
        return "bg-slate-400 text-white";
    }
  };

  const getDifficultyClass = () => {
    switch (project.difficulty) {
      case "Beginner":
        return "difficulty-beginner";
      case "Intermediate":
        return "difficulty-intermediate";
      case "Advanced":
        return "difficulty-advanced";
      default:
        return "text-slate-600";
    }
  };

  const handlePreview = () => {
    if (project.status === "Completed" && project.code) {
      onViewCode(project);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: project.title,
          text: project.description,
          url: window.location.href,
        });
      } catch (error) {
        console.log("Share cancelled");
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <div
      className="project-card animate-slide-up"
      style={style}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative">
        <img
          src={project.imageUrl || "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250"}
          alt={project.title}
          className="w-full h-48 object-cover"
        />
        
        {/* Status Badge */}
        <div className={`absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${getStatusClass()}`}>
          {getStatusIcon()}
          {project.status}
        </div>

        {/* Hover Overlay */}
        <div className={`project-overlay ${isHovered ? "opacity-100" : "opacity-0"}`}>
          {project.status === "Completed" ? (
            <button
              onClick={handlePreview}
              className="bg-white text-slate-800 px-4 py-2 rounded-lg font-medium hover:bg-slate-100 transition-colors flex items-center gap-2"
            >
              <Play size={16} />
              Live Preview
            </button>
          ) : project.status === "In Progress" ? (
            <div className="bg-white/80 text-slate-800 px-4 py-2 rounded-lg font-medium cursor-not-allowed flex items-center gap-2">
              <Clock size={16} />
              Coming Soon
            </div>
          ) : (
            <div className="bg-white/80 text-slate-800 px-4 py-2 rounded-lg font-medium cursor-not-allowed flex items-center gap-2">
              <Calendar size={16} />
              Planned
            </div>
          )}
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-primary">
            Day {project.day}
          </span>
          <span className={`text-xs ${getDifficultyClass()}`}>
            {project.difficulty}
          </span>
        </div>

        <h3 className="font-semibold text-slate-800 mb-2">{project.title}</h3>
        <p className="text-slate-600 text-sm mb-4 line-clamp-3">
          {project.description}
        </p>

        {/* Tags */}
        {project.tags && project.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.map((tag, index) => (
              <span key={index} className="tag">
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Progress Bar for In Progress projects */}
        {project.status === "In Progress" && (
          <div className="mb-4">
            <div className="w-full bg-slate-200 rounded-full h-2">
              <div
                className="bg-yellow-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${project.progress}%` }}
              ></div>
            </div>
            <div className="flex justify-between items-center mt-2">
              <span className="text-slate-500 text-sm">{project.progress}% Complete</span>
              <span className="text-slate-500 text-sm">ETA: 2 days</span>
            </div>
          </div>
        )}

        {/* Planned project info */}
        {project.status === "Planned" && (
          <div className="text-center mb-4">
            <span className="text-slate-500 text-sm">Scheduled for Week 8</span>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex justify-between items-center">
          {project.code ? (
            <button
              onClick={() => onViewCode(project)}
              className="text-primary hover:text-primary/80 text-sm font-medium flex items-center gap-1"
            >
              <Code size={16} />
              View Code
            </button>
          ) : (
            <span className="text-slate-400 text-sm">Code coming soon</span>
          )}
          
          <button
            onClick={handleShare}
            className="text-slate-600 hover:text-slate-700 text-sm flex items-center gap-1"
          >
            <Share size={16} />
            Share
          </button>
        </div>
      </div>
    </div>
  );
}
