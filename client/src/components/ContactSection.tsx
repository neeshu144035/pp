import { motion } from "framer-motion";

export default function ContactSection() {
  const contactInfo = [
    {
      icon: "fas fa-envelope",
      color: "text-electric-blue",
      label: "Email",
      value: "neeshuvaninagara@gmail.com",
      href: "mailto:neeshuvaninagara@gmail.com"
    },
    {
      icon: "fas fa-phone",
      color: "text-space-blue",
      label: "Phone",
      value: "+91 6238602144",
      href: "tel:+916238602144"
    },
    {
      icon: "fab fa-linkedin",
      color: "text-electric-blue",
      label: "LinkedIn",
      value: "linkedin.com/in/maneesh-kulal-9728ab372",
      href: "https://linkedin.com/in/maneesh-kulal-9728ab372"
    }
  ];

  return (
    <section id="contact" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">
            Let's Build Something Amazing
          </h2>
          <div className="w-24 h-1 bg-electric-blue mx-auto rounded-full"></div>
        </motion.div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            className="relative"
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-space-blue/20 to-electric-blue/20 rounded-2xl blur-2xl"></div>
            <div className="relative glass-card rounded-2xl p-2">
              <div className="aspect-video rounded-xl overflow-hidden bg-gradient-to-br from-space-dark via-space-blue/30 to-electric-blue/20 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">
                    <i className="fas fa-rocket text-electric-blue"></i>
                  </div>
                  <p className="text-gray-300 text-lg">
                    Ready to automate your business?
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            className="glass-card rounded-2xl p-8"
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <div className="space-y-6 mb-8">
              {contactInfo.map((contact, index) => (
                <motion.div
                  key={contact.label}
                  className="flex items-center space-x-4"
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <i className={`${contact.icon} text-2xl ${contact.color}`}></i>
                  {contact.href ? (
                    <a
                      href={contact.href}
                      target={contact.href.startsWith('http') ? '_blank' : undefined}
                      rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="text-lg hover:text-electric-blue transition-colors"
                      data-testid={`contact-${contact.label.toLowerCase()}`}
                    >
                      {contact.value}
                    </a>
                  ) : (
                    <span className="text-lg">{contact.value}</span>
                  )}
                </motion.div>
              ))}
            </div>
            
            <motion.div
              className="text-center"
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              viewport={{ once: true }}
            >
              <motion.a
                href="https://cal.com/maneeshv/book-a-call"
                target="_blank"
                rel="noopener noreferrer"
                className="booking-btn inline-flex items-center px-8 py-4 rounded-full text-lg font-semibold shadow-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                data-testid="contact-schedule-call"
              >
                <i className="fas fa-calendar-check mr-2"></i>
                Schedule a Call
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
