import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

function Skills() {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <section id="skills" style={styles.section} data-aos="fade-up">
      <h2 style={styles.heading}>My Skills</h2>
      <ul style={styles.list}>
        {skillsList.map((skill, index) => (
          <li
            key={index}
            style={{
              ...styles.skillItem,
              animationDelay: `${index * 100}ms`,
            }}
            data-aos="zoom-in"
          >
            {skill}
          </li>
        ))}
      </ul>
    </section>
  );
}

const skillsList = [
  'HTML5',
  'CSS3',
  'JavaScript',
  'Python',
  'React (Basic)',
  'Git & GitHub',
];

const styles = {
  section: {
    padding: '4rem 2rem',
    backgroundColor: '#ffffff',
    textAlign: 'center',
  },
  heading: {
    fontSize: '2.5rem',
    marginBottom: '2rem',
    fontWeight: '600',
    color: '#333',
  },
  list: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    listStyle: 'none',
    gap: '1.5rem',
    padding: 0,
    margin: 0,
  },
  skillItem: {
    backgroundColor: '#f0f0f0',
    padding: '1rem 1.5rem',
    borderRadius: '10px',
    fontSize: '1.1rem',
    fontWeight: '500',
    color: '#333',
    boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
    transition: 'transform 0.3s ease, background-color 0.3s ease',
  },
};

// Optionally, you could add hover effects via CSS classes instead of inline styles.

export default Skills;
