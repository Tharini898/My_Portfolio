import { Linkedin, Github, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-800 text-slate-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h3 className="text-xl font-semibold text-white mb-4">
            Bavatharini Gokulanandan
          </h3>
          <p className="mb-6">Data Analyst | MSc Data Science Student | 100 Days of Python Challenge</p>
          
          <div className="flex justify-center space-x-6 mb-6">
            <a
              href="https://www.linkedin.com/in/bavatharini-gokulanandan-81b761191/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
            >
              <Linkedin size={20} />
            </a>
            <a href="#" className="social-link">
              <Github size={20} />
            </a>
            <a href="#" className="social-link">
              <Twitter size={20} />
            </a>
          </div>
          
          <p className="text-slate-500 text-sm">
            © 2024 Bavatharini Gokulanandan. Built with Python passion and continuous learning.
          </p>
        </div>
      </div>
    </footer>
  );
}
