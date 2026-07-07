import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Nav from "./Components/Navbar/Nav"
import Greeting from './Components/Greeting'
import Test from './Components/Many test/Test'
import About from './Components/About/About'
function App() {
  

  return (
    <>
    <Nav/>
    <About/>
    <Test/> 
    </>
  );
}
const styles = {
 
  
};


export default App;
