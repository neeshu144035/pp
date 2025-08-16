import { motion } from "framer-motion";

export default function SkillsSection() {
  const skills = [
    {
      category: "Voice AI Agents",
      icon: "fas fa-microphone-alt",
      color: "text-space-blue",
      skills: ["Retell", "Vapi"]
    },
    {
      category: "Workflow Automation",
      icon: "fas fa-cogs",
      color: "text-electric-blue",
      skills: ["n8n", "Make.com"]
    },
    {
      category: "Scheduling Systems",
      icon: "fas fa-calendar-check",
      color: "text-cosmic-purple",
      skills: ["Cal.com", "Google Calendar"]
    }
  ];

  const additionalSkills = [
    {
      category: "CRM & Lead Management",
      icon: "fas fa-database",
      color: "text-electric-blue",
      skills: ["Sheets/CRM integrations", "Lead scoring"]
    },
    {
      category: "Communication Automation",
      icon: "fas fa-comment-dots",
      color: "text-space-blue",
      skills: ["WhatsApp Bots", "SMS Automation", "Email Workflows"]
    }
  ];

  return (
    <section id="skills" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">Skills & Expertise</h2>
          <div className="w-24 h-1 bg-electric-blue mx-auto rounded-full"></div>
        </motion.div>
        
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.category}
              className="glass-card rounded-xl p-6 text-center"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-4xl mb-4">
                <i className={`${skill.icon} ${skill.color}`}></i>
              </div>
              <h3 className="text-xl font-bold mb-4">{skill.category}</h3>
              <div className="flex flex-wrap justify-center gap-2">
                {skill.skills.map((s) => (
                  <span key={s} className="skill-badge px-3 py-1 rounded-full text-sm">
                    {s}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {additionalSkills.map((skill, index) => (
            <motion.div
              key={skill.category}
              className="glass-card rounded-xl p-6"
              initial={{ x: index % 2 === 0 ? -50 : 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 + index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
            >
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <i className={`${skill.icon} mr-3 ${skill.color}`}></i>
                {skill.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {skill.skills.map((s) => (
                  <span key={s} className="skill-badge px-3 py-1 rounded-full text-sm">
                    {s}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div
          className="text-center"
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          viewport={{ once: true }}
        >
          <motion.a
            href="https://cal.com/maneeshv/book-a-call"
            target="_blank"
            rel="noopener noreferrer"
            className="booking-btn inline-flex items-center px-8 py-4 rounded-full font-semibold shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            data-testid="skills-book-call"
          >
            <i className="fas fa-rocket mr-2"></i>
            Build Something Together
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
