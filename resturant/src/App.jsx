import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Nav from "./Components/Navbar/Nav"

function App() {
  

  return (
    <>
      <div>
      <Nav />

      <section style={styles.hero}>
        <h1>Welcome to Restaurant 911</h1>
        <p>Emergency food delivery</p>
        
      </section>
    </div>
        
        
      </>
  );
}
const styles = {
  hero: {
    textAlign: "center",
    padding: "100px 20px",
    backgroundColor: "#f4f4f4",
    minHeight: "100vh",
  },
  
};


export default App;
