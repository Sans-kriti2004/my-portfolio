function Footer() {
  return (
    <footer style={styles.footer}>
      <p>© {new Date().getFullYear()} Sanskriti Dixit. All rights reserved.</p>
    </footer>
  );
}

const styles = {
  footer: {
    backgroundColor: "#1a1a1a",
    color: "#ffffff",
    textAlign: "center",
    padding: "1.2rem",
    fontSize: "0.95rem",
    fontWeight: 400,
    marginTop: "3rem",
    letterSpacing: "0.5px",
  },
};

export default Footer;
