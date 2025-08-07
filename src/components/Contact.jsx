function Contact() {
  return (
    <section id="contact" style={styles.section} data-aos="fade-up">
      <h2 style={styles.heading}>Contact Me</h2>
      <p>
        Email:{" "}
        <a href="mailto:sanskritidixit34@gmail.com">
          sanskritidixit34@gmail.com
        </a>
      </p>
      <p>
        GitHub:{" "}
        <a
          href="https://github.com/Sans-kriti2004"
          target="_blank"
          rel="noopener noreferrer"
        >
          github.com/Sans-kriti2004
        </a>
      </p>
      <p>
        LinkedIn:{" "}
        <a
          href="https://linkedin.com/in/sanskriti-dixit-abab66297"
          target="_blank"
          rel="noopener noreferrer"
        >
          linkedin.com/in/sanskriti-dixit-abab66297
        </a>
      </p>
    </section>
  );
}

const styles = {
  section: {
    padding: "3rem 2rem",
    backgroundColor: "#f0f0f0",
    textAlign: "center",
  },
  heading: {
    fontSize: "2rem",
    marginBottom: "1.5rem",
  },
};

export default Contact;
