import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">About Me</h2>
          <div className="w-24 h-1 bg-electric-blue mx-auto rounded-full"></div>
        </motion.div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            className="glass-card rounded-2xl p-8"
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              I'm an AI automation developer specializing in creating production-ready solutions that automate 
              lead capture, qualification, follow-ups, and appointment booking.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              Skilled in Retell, Vapi, n8n, Make.com, and Cal.com, I help service businesses like dental clinics, 
              real estate agencies, and local providers replace manual front-desk work with scalable AI systems.
            </p>
            <motion.a
              href="https://cal.com/maneeshv/book-a-call"
              target="_blank"
              rel="noopener noreferrer"
              className="booking-btn inline-flex items-center px-6 py-3 rounded-full font-semibold shadow-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              data-testid="about-book-call"
            >
              <i className="fas fa-phone mr-2"></i>
              Let's Talk
            </motion.a>
          </motion.div>
          
          <motion.div
            className="space-y-6"
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-space-blue/20 to-electric-blue/20 rounded-2xl blur-xl"></div>
              <div className="relative glass-card rounded-2xl p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center">
                  <i className="fas fa-graduation-cap mr-3 text-electric-blue"></i>
                  Education
                </h3>
                <p className="text-gray-300">
                  Pursuing B.E. in Artificial Intelligence & Machine Learning at Visvesvarayya University, graduating in 2026.
                </p>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-electric-blue/20 to-cosmic-purple/20 rounded-2xl blur-xl"></div>
              <div className="relative glass-card rounded-2xl p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center">
                  <i className="fas fa-briefcase mr-3 text-cosmic-purple"></i>
                  Experience
                </h3>
                <p className="text-gray-300">
                  <strong>AI Automation Developer (Freelance)</strong><br />
                  2024 – Present<br />
                  Developing custom AI solutions for service businesses worldwide.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
