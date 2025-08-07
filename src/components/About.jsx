function About() {
  return (
    <section id="about" style={styles.section} data-aos="fade-up">
      <h2 style={styles.heading}>
        About Me
        <div style={styles.underline}></div>
      </h2>
      <p style={styles.text}>
        I’m <strong>Sanskriti Dixit</strong>, a passionate 3rd-year B.Tech student with a keen interest in <strong>web development</strong> and creating user-focused digital experiences. My journey revolves around exploring <strong>frontend technologies</strong>, building responsive designs, and continuously learning to improve my craft. This portfolio reflects my dedication and growth as a developer.
      </p>
    </section>
  );
}

const styles = {
  section: {
    padding: '4rem 2rem',
    backgroundColor: '#ffffff',
    textAlign: 'center',
  },
  heading: {
    fontSize: '2.5rem',
    marginBottom: '1rem',
    fontWeight: '600',
    color: '#333',
    position: 'relative',
    display: 'inline-block',
  },
  underline: {
    width: '60px',
    height: '4px',
    backgroundColor: '#007BFF',
    margin: '0.5rem auto 1.5rem',
    borderRadius: '2px',
  },
  text: {
    maxWidth: '800px',
    margin: '0 auto',
    fontSize: '1.15rem',
    lineHeight: '1.8',
    color: '#555',
    padding: '0 1rem',
  },
};

export default About;
