import { Navbar, Welcom, Docs,Home } from "#components";
import { Terminal, Safari, Resume, Finder,Text,Image, Contact } from "#windows"; 
import gsap from "gsap";
import React from "react";
import useWindowStore from "#store/window";

import Draggable from "gsap/Draggable";
gsap.registerPlugin(Draggable);

function App() {
   const { windows } = useWindowStore();
  
  // Debug: log all window states
  React.useEffect(() => {
    console.log("🏠 App - All window states:", windows);
  }, [windows]);


  
  return (
    <main>
      <Navbar />
      <Welcom />
      <Docs />
      <Home/>
      
      <Terminal />
      <Safari />
      <Resume />
      <Finder />
      <Text/>
      <Image/>
      <Contact/>
      
    </main>
  );
}

export default App;
