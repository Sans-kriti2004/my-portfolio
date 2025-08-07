function Navbar() {
    return (
        <nav style={styles.nav}>
            <div style={styles.logo}>Sanskriti</div>
            <ul style={styles.navLinks}>
                <li><a href="#about" style={styles.link}>About</a></li>
                <li><a href="#projects" style={styles.link}>Projects</a></li>
                <li><a href="#skills" style={styles.link}>Skills</a></li>
                <li><a href="#contact" style={styles.link}>Contact</a></li>
            </ul>
        </nav>
    );
}

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1.5rem 2rem',
    backgroundColor: '#fff',
    boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
    position: 'sticky',
    top: 0,
    zIndex: 999
  },
  logo: {
    fontSize: '1.5rem',
    fontWeight: '600',
    color: '#222',
    cursor: 'pointer'
  },
  navLinks: {
    listStyle: 'none',
    display: 'flex',
    gap: '1.5rem',
    margin: 0,
    padding: 0
  },
  link: {
    textDecoration: 'none',
    color: '#222',
    fontSize: '1rem',
    transition: 'color 0.3s',
  }
};

// Add hover effect with inline styles via JavaScript (or use CSS classes for better scalability)
document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll("nav a");
  links.forEach(link => {
    link.addEventListener("mouseover", () => link.style.color = "#007BFF");
    link.addEventListener("mouseout", () => link.style.color = "#222");
  });
});

export default Navbar;
