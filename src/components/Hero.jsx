function Hero() {
  return (
    <section id="home" style={styles.hero} data-aos="fade-up">
      <div style={styles.container}>
        <h1 style={styles.title}>
          Hello, I'm <span style={styles.highlight}>Sanskriti Dixit</span>
        </h1>
        <p style={styles.subtitle}>I'm a passionate Web Developer</p>
        <a href="#projects" style={styles.cta}>See My Work</a>
      </div>
    </section>
  );
}

const styles = {
  hero: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '5rem 2rem',
    textAlign: 'center',
    background: 'linear-gradient(135deg, #f5f7fa, #c3cfe2)',
    minHeight: '80vh',
  },
  container: {
    maxWidth: '800px',
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: '700',
    marginBottom: '1rem',
    color: '#333',
  },
  highlight: {
    color: '#007BFF',
  },
  subtitle: {
    fontSize: '1.25rem',
    color: '#555',
    marginBottom: '2rem',
  },
  cta: {
    display: 'inline-block',
    padding: '0.8rem 2rem',
    backgroundColor: '#007BFF',
    color: '#fff',
    borderRadius: '8px',
    textDecoration: 'none',
    fontWeight: '500',
    transition: 'all 0.3s ease',
  },
};

export default Hero;
