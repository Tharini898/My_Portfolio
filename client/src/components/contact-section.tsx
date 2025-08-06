import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { insertContactMessageSchema } from "@shared/schema";
import { Linkedin, Github, Mail } from "lucide-react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const { toast } = useToast();
  const queryClient = useQueryClient();

  const contactMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      const validatedData = insertContactMessageSchema.parse(data);
      return apiRequest("POST", "/api/contact", validatedData);
    },
    onSuccess: () => {
      toast({
        title: "Message sent successfully!",
        description: "Thank you for reaching out. I'll get back to you soon.",
      });
      setFormData({ name: "", email: "", message: "" });
      queryClient.invalidateQueries({ queryKey: ["/api/contact-messages"] });
    },
    onError: () => {
      toast({
        title: "Failed to send message",
        description: "Please try again later.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    contactMutation.mutate(formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section id="contact" className="py-20 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-slide-up">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">
            Let's Connect
          </h2>
          <p className="text-xl text-slate-600 mb-12 text-balance">
            Interested in collaborating or discussing Python development? I'd love to hear from you!
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white p-6 rounded-xl shadow-sm animate-bounce-in">
            <Linkedin className="text-primary text-3xl mb-4 mx-auto" />
            <h3 className="font-semibold text-slate-800 mb-2">LinkedIn</h3>
            <a
              href="https://www.linkedin.com/in/bavatharini-gokulanandan-81b761191/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-primary/80 text-sm transition-colors"
            >
              Connect with me
            </a>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm animate-bounce-in" style={{ animationDelay: "0.2s" }}>
            <Github className="text-slate-800 text-3xl mb-4 mx-auto" />
            <h3 className="font-semibold text-slate-800 mb-2">GitHub</h3>
            <a
              href="#"
              className="text-primary hover:text-primary/80 text-sm transition-colors"
            >
              View my repositories
            </a>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm animate-bounce-in" style={{ animationDelay: "0.4s" }}>
            <Mail className="text-primary text-3xl mb-4 mx-auto" />
            <h3 className="font-semibold text-slate-800 mb-2">Email</h3>
            <a
              href="mailto:contact@example.com"
              className="text-primary hover:text-primary/80 text-sm transition-colors"
            >
              Send me a message
            </a>
          </div>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-sm animate-slide-up" style={{ animationDelay: "0.6s" }}>
          <h3 className="text-xl font-semibold text-slate-800 mb-6">Send a Message</h3>
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="contact-input"
                  placeholder="Your name"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="contact-input"
                  placeholder="your@email.com"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Message
              </label>
              <textarea
                rows={5}
                name="message"
                value={formData.message}
                onChange={handleChange}
                className="contact-textarea"
                placeholder="Your message..."
                required
              />
            </div>
            <button
              type="submit"
              disabled={contactMutation.isPending}
              className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {contactMutation.isPending ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
