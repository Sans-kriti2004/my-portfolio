import { motion } from "framer-motion";

function Projects() {
  const projectData = [
    {
      title: "To-Do List App",
      description: "Manage tasks with deadlines and completion tracking.",
      link: "#"
    },
    {
      title: "Password Generator",
      description: "Creates secure passwords based on user preferences.",
      link: "#"
    },
    {
      title: "Smart Contact Book",
      description: "Store, update, and search contact details easily.",
      link: "#"
    }
  ];

  return (
    <section id="projects" style={styles.section}>
      <motion.h2
        style={styles.heading}
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        My Projects
      </motion.h2>

      <div style={styles.projectsGrid}>
        {projectData.map((project, index) => (
          <motion.div
            key={index}
            style={styles.card}
            whileHover={{ scale: 1.05, boxShadow: "0 12px 32px rgba(0, 0, 0, 0.15)" }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            viewport={{ once: true }}
          >
            <h3 style={styles.cardTitle}>{project.title}</h3>
            <p style={styles.cardDescription}>{project.description}</p>
            <a href={project.link} style={styles.link} target="_blank" rel="noopener noreferrer">
              View Project
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: '4rem 2rem',
    backgroundColor: '#f8f9fa',
  },
  heading: {
    fontSize: '2.5rem',
    marginBottom: '2rem',
    textAlign: 'center',
    color: '#333',
    fontWeight: '700',
  },
  projectsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '2rem',
    marginTop: '2rem',
  },
  card: {
    background: '#ffffff',
    padding: '2rem',
    borderRadius: '16px',
    boxShadow: '0 6px 20px rgba(0,0,0,0.08)',
    textAlign: 'center',
    transition: '0.3s ease',
  },
  cardTitle: {
    fontSize: '1.5rem',
    marginBottom: '0.8rem',
    color: '#222',
    fontWeight: '600',
  },
  cardDescription: {
    fontSize: '1rem',
    color: '#555',
    marginBottom: '1.2rem',
    lineHeight: '1.6',
  },
  link: {
    display: 'inline-block',
    marginTop: '0.5rem',
    padding: '0.5rem 1rem',
    backgroundColor: '#007bff',
    color: '#fff',
    borderRadius: '8px',
    textDecoration: 'none',
    transition: 'background-color 0.3s ease',
  }
};

export default Projects;
