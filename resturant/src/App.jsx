import { useState } from 'react'
import "./App.css"
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Nav from "./Components/Navbar/Nav"
import Greeting from './Components/Greeting'
import Test from './Components/Many test/Test'
import About from './Components/About/About'
import Menu from './Components/Menu/Menu';
function App() {
  

  return (
    <>
    <Nav/>
    <About/>
    <Menu/>
    {/* <Test/> */}
    <Test/> 
    </>
  );
}



export default App;
