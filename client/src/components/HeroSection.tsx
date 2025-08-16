import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative z-10 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Floating Elements */}
          <div className="absolute inset-0 pointer-events-none">
            <motion.div
              className="absolute top-20 left-10 w-16 h-16 rounded-lg bg-space-blue/20"
              animate={{ y: [-20, 20, -20] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute top-32 right-20 w-12 h-12 rounded-full bg-electric-blue/30"
              animate={{ y: [20, -20, 20] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            />
            <motion.div
              className="absolute bottom-32 left-20 w-8 h-8 rounded-lg bg-cosmic-purple/25"
              animate={{ y: [-15, 15, -15] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 4 }}
            />
          </div>
          
          {/* Profile Image */}
          <motion.div
            className="mb-8"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="relative">
              <motion.div
                className="w-48 h-48 mx-auto rounded-full overflow-hidden border-4 border-electric-blue shadow-2xl shadow-electric-blue/30"
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              >
                <img
                  src="https://i.postimg.cc/hjvkyT2d/Profesional-Image.png"
                  alt="Maneesh V - AI Automation Developer"
                  className="w-full h-full object-cover"
                  data-testid="profile-image"
                />
              </motion.div>
              
              {/* Floating decorative elements around profile */}
              <motion.div
                className="absolute -top-4 -left-4 w-4 h-4 bg-electric-blue rounded-full"
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.div
                className="absolute top-8 -right-8 w-3 h-3 bg-cosmic-purple rounded-full"
                animate={{ scale: [1.5, 1, 1.5], opacity: [1, 0.5, 1] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              />
              <motion.div
                className="absolute -bottom-2 left-8 w-2 h-2 bg-white rounded-full"
                animate={{ scale: [1, 2, 1], opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              />
            </div>
          </motion.div>
          
          {/* Name and Title */}
          <motion.h1
            className="text-5xl md:text-7xl font-bold mb-4"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <span className="gradient-text">Maneesh V</span>
          </motion.h1>
          
          <motion.p
            className="text-xl md:text-2xl text-gray-300 mb-6"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            AI Automation Developer
          </motion.p>
          
          <motion.p
            className="text-lg md:text-xl text-gray-400 mb-12 max-w-3xl mx-auto"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            Building AI voice agents and automation systems for service businesses
          </motion.p>
          
          {/* CTA Button */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            <motion.a
              href="https://cal.com/maneeshv/book-a-call"
              target="_blank"
              rel="noopener noreferrer"
              className="booking-btn inline-flex items-center px-8 py-4 rounded-full text-lg font-semibold shadow-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              data-testid="hero-book-call"
            >
              <i className="fas fa-rocket mr-3"></i>
              Book a Call
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
