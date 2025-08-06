import { useState } from "react";
import { X, Play, Copy, Calendar } from "lucide-react";
import { type Project } from "@shared/schema";
import PythonRunner from "./python-runner";

interface CodeModalProps {
  project: Project;
  onClose: () => void;
}

export default function CodeModal({ project, onClose }: CodeModalProps) {
  const [showRunner, setShowRunner] = useState(true); // Start with runner by default for live preview

  const handleCopyCode = async () => {
    if (project.code) {
      try {
        await navigator.clipboard.writeText(project.code);
        // You could add a toast notification here
      } catch (error) {
        console.error("Failed to copy code:", error);
      }
    }
  };

  const handleRunCode = () => {
    setShowRunner(true);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="flex items-center gap-4">
            <h3 className="text-xl font-semibold text-slate-800">
              {project.title} - {showRunner ? "Live Demo" : "Source Code"}
            </h3>
            <div className="flex gap-2">
              <button
                onClick={() => setShowRunner(true)}
                className={`px-3 py-1 rounded text-sm ${
                  showRunner ? "bg-primary text-white" : "bg-slate-200 text-slate-600"
                }`}
              >
                Live Demo
              </button>
              <button
                onClick={() => setShowRunner(false)}
                className={`px-3 py-1 rounded text-sm ${
                  !showRunner ? "bg-primary text-white" : "bg-slate-200 text-slate-600"
                }`}
              >
                View Code
              </button>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-500 hover:text-slate-700 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="modal-body">
          {showRunner ? (
            <PythonRunner
              code={project.code || ""}
              onBack={() => setShowRunner(false)}
            />
          ) : (
            <>
              <div className="code-highlight rounded-lg p-6 overflow-auto mb-6 max-h-96">
                <pre className="text-sm whitespace-pre-wrap break-words">
                  <code className="text-green-400 font-mono leading-relaxed">
                    {project.code || "# Code not available yet"}
                  </code>
                </pre>
              </div>

              <div className="flex justify-between items-center">
                <div className="flex space-x-4">
                  {project.code && (
                    <>
                      <button
                        onClick={handleRunCode}
                        className="btn-primary flex items-center gap-2"
                      >
                        <Play size={16} />
                        Run Code
                      </button>
                      <button
                        onClick={handleCopyCode}
                        className="btn-secondary flex items-center gap-2"
                      >
                        <Copy size={16} />
                        Copy Code
                      </button>
                    </>
                  )}
                </div>
                <div className="text-sm text-slate-500 flex items-center gap-1">
                  <Calendar size={16} />
                  Day {project.day} Project
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
