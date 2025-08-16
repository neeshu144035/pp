import { motion } from "framer-motion";
import { useState } from "react";
import ProjectModal from "./ProjectModal";

export default function PortfolioSection() {
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  const projects = [
    {
      id: "project1",
      icon: "fas fa-tooth",
      color: "text-space-blue",
      title: "Dental Clinic Voice Receptionist",
      technologies: ["Retell AI", "Cal.com", "Make.com"],
      description: "Automated receptionist handling patient calls and appointments",
      fullDescription: "Developed an AI-powered voice receptionist for a dental clinic that handles patient calls, appointment scheduling, and basic inquiries 24/7.",
      results: "Saved staff 10+ hours/week, increased bookings by 30%"
    },
    {
      id: "project2",
      icon: "fas fa-home",
      color: "text-electric-blue",
      title: "Real Estate Inbound Agent",
      technologies: ["Vapi", "n8n"],
      description: "Voice agent for property inquiries and showing appointments",
      fullDescription: "Built an intelligent voice agent for a real estate agency to handle property inquiries, schedule showings, and qualify potential buyers automatically.",
      results: "Captured 40% more leads, reduced response time to under 2 minutes"
    },
    {
      id: "project3",
      icon: "fas fa-bell",
      color: "text-cosmic-purple",
      title: "Appointment Reminder Agent",
      technologies: ["Retell AI", "Make.com"],
      description: "Automated reminder calls for scheduled appointments",
      fullDescription: "Created an automated appointment reminder system that calls patients 24-48 hours before their scheduled appointments, reducing no-shows significantly.",
      results: "Reduced no-shows by 65%, improved patient satisfaction"
    },
    {
      id: "project4",
      icon: "fas fa-user-check",
      color: "text-electric-blue",
      title: "Lead Qualification System",
      technologies: ["n8n", "Sheets", "Gemini"],
      description: "AI-powered lead scoring and qualification workflow",
      fullDescription: "Developed an AI-powered lead qualification system that automatically scores and categorizes incoming leads based on multiple criteria using advanced AI models.",
      results: "Improved lead conversion by 45%, saved 8 hours/week of manual work"
    },
    {
      id: "project5",
      icon: "fab fa-whatsapp",
      color: "text-space-blue",
      title: "WhatsApp Lead Chatbot",
      technologies: ["WhatsApp API", "Sheets"],
      description: "Conversational bot for lead engagement on WhatsApp",
      fullDescription: "Built an intelligent WhatsApp chatbot that engages with leads, answers frequently asked questions, and automatically schedules follow-ups based on user responses.",
      results: "Increased engagement rate by 70%, automated 90% of initial responses"
    }
  ];

  const openModal = (projectId: string) => {
    setSelectedProject(projectId);
  };

  const closeModal = () => {
    setSelectedProject(null);
  };

  return (
    <section id="portfolio" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">Portfolio</h2>
          <div className="w-24 h-1 bg-electric-blue mx-auto rounded-full"></div>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className="project-card rounded-xl p-6 cursor-pointer"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              onClick={() => openModal(project.id)}
              data-testid={`project-${project.id}`}
            >
              <div className="text-4xl mb-4 text-center">
                <i className={`${project.icon} ${project.color}`}></i>
              </div>
              <h3 className="text-xl font-bold mb-3">{project.title}</h3>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.map((tech) => (
                  <span key={tech} className="skill-badge px-2 py-1 rounded text-xs">
                    {tech}
                  </span>
                ))}
              </div>
              <p className="text-gray-300 text-sm mb-4">{project.description}</p>
              <div className="text-electric-blue font-semibold text-sm">
                Click for details →
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Modal */}
      {selectedProject && (
        <ProjectModal
          project={projects.find(p => p.id === selectedProject)!}
          isOpen={!!selectedProject}
          onClose={closeModal}
        />
      )}
    </section>
  );
}
