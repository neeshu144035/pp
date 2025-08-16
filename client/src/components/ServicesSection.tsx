import { motion } from "framer-motion";

export default function ServicesSection() {
  const services = [
    {
      icon: "fas fa-phone-volume",
      color: "text-space-blue",
      title: "Voice AI Agents",
      description: "Inbound/outbound receptionists for calls that handle customer inquiries 24/7",
      cta: "Book Consultation"
    },
    {
      icon: "fas fa-calendar-plus",
      color: "text-electric-blue",
      title: "Appointment Booking",
      description: "Automated scheduling and booking systems that integrate with your existing calendar",
      cta: "Get Started"
    },
    {
      icon: "fas fa-funnel-dollar",
      color: "text-cosmic-purple",
      title: "Lead Qualification",
      description: "Automated lead capture, qualification, and follow-up systems to maximize conversions",
      cta: "Learn More"
    },
    {
      icon: "fas fa-chart-line",
      color: "text-electric-blue",
      title: "CRM Integration",
      description: "Sheets/CRM integrations for seamless lead tracking and management",
      cta: "Discuss Project"
    },
    {
      icon: "fab fa-whatsapp",
      color: "text-space-blue",
      title: "WhatsApp Automation",
      description: "WhatsApp, SMS & Email automation workflows for customer engagement",
      cta: "Explore Options"
    },
    {
      icon: "fas fa-plug",
      color: "text-cosmic-purple",
      title: "API Integrations",
      description: "Custom webhooks and REST API integrations to connect your systems",
      cta: "Get Quote"
    }
  ];

  return (
    <section id="services" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">Services</h2>
          <div className="w-24 h-1 bg-electric-blue mx-auto rounded-full"></div>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="glass-card rounded-xl p-8 text-center hover:scale-105 transition-transform duration-300"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-5xl mb-6">
                <i className={`${service.icon} ${service.color}`}></i>
              </div>
              <h3 className="text-xl font-bold mb-4">{service.title}</h3>
              <p className="text-gray-300 mb-6">{service.description}</p>
              <motion.a
                href="https://cal.com/maneeshv/book-a-call"
                target="_blank"
                rel="noopener noreferrer"
                className="booking-btn inline-block px-6 py-3 rounded-full font-semibold shadow-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                data-testid={`service-${service.title.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {service.cta}
              </motion.a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
