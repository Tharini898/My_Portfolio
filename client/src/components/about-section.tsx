import { Code, Globe } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">About Me</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto text-balance">
            A dedicated Data Analyst with expertise in Python, SQL, and machine learning, passionate about continuous learning
          </p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 animate-slide-up">
            <div className="prose prose-lg max-w-none">
              <p className="text-slate-600 mb-6 leading-relaxed">
                I'm a Data Analyst currently working at Sumathi Holdings, where I extract, transform and analyze 
                data from various financial systems to identify trends and anomalies. I create data visualizations 
                and presentations to communicate insights to management and Board of Directors, while developing 
                continuous monitoring dashboards and solutions.
              </p>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Currently pursuing my MSc in Data Science at Coventry University and completing the 100 Days of Python 
                Challenge by Angela Yu. I'm passionate about making data science and Python programming accessible by 
                creating interactive demonstrations that run directly in the browser, allowing others to experience 
                and learn from real-world data analysis projects.
              </p>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-6 mt-8">
              <div className="bg-slate-50 p-6 rounded-xl animate-bounce-in">
                <Code className="text-primary text-2xl mb-4" />
                <h3 className="font-semibold text-slate-800 mb-2">Data Analysis & Python</h3>
                <p className="text-slate-600 text-sm">
                  Expert in Python, SQL, and data analysis with machine learning model development
                </p>
              </div>
              <div className="bg-slate-50 p-6 rounded-xl animate-bounce-in" style={{ animationDelay: "0.2s" }}>
                <Globe className="text-primary text-2xl mb-4" />
                <h3 className="font-semibold text-slate-800 mb-2">Data Visualization</h3>
                <p className="text-slate-600 text-sm">
                  Creating interactive dashboards with Power BI and Python for data storytelling
                </p>
              </div>
            </div>
          </div>
          
          <div className="animate-fade-in">
            <img
              src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=800"
              alt="Coding projects showcase"
              className="rounded-xl shadow-lg w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
