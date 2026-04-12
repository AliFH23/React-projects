function Nav() {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>911</h2>
      <ul style={styles.links}>
        <li>Home</li>
        <li>Menu</li>
        <li>About</li>
        <li>Services</li>
        <li>Contact</li>
      </ul>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 40px",
    backgroundColor: "#222",
    color: "white",
  },
  logo: {
    margin: 0,
  },
  links: {
    display: "flex",
    listStyle: "none",
    gap: "20px",
    margin: 0,
  },
};

export default Nav;