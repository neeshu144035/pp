import { motion, AnimatePresence } from "framer-motion";

interface Project {
  id: string;
  icon: string;
  color: string;
  title: string;
  technologies: string[];
  description: string;
  fullDescription: string;
  results: string;
}

interface ProjectModalProps {
  project: Project;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-space-dark/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="glass-card rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 50 }}
            transition={{ type: "spring", duration: 0.5 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold gradient-text">{project.title}</h3>
              <button
                onClick={onClose}
                className="text-2xl hover:text-electric-blue transition-colors"
                data-testid="close-modal"
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            
            <div className="space-y-4 mb-8">
              <div className="text-center text-4xl mb-4">
                <i className={`${project.icon} ${project.color}`}></i>
              </div>
              
              <p className="text-gray-300 leading-relaxed">{project.fullDescription}</p>
              
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span key={tech} className="skill-badge px-3 py-1 rounded-full text-sm">
                    {tech}
                  </span>
                ))}
              </div>
              
              <div className="bg-green-900/30 border border-green-500/50 rounded-lg p-4">
                <p className="text-green-300 font-semibold">
                  <i className="fas fa-chart-line mr-2"></i>
                  Results: {project.results}
                </p>
              </div>
            </div>
            
            <motion.a
              href="https://cal.com/maneeshv/book-a-call"
              target="_blank"
              rel="noopener noreferrer"
              className="booking-btn inline-flex items-center justify-center px-6 py-3 rounded-full font-semibold shadow-lg w-full"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              data-testid="modal-book-call"
            >
              <i className="fas fa-phone mr-2"></i>
              Discuss Similar Project
            </motion.a>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
