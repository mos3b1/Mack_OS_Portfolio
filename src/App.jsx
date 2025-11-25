import { Navbar,Welcom,Docs } from "#components";
import { Terminal } from "#windows";
import gsap from "gsap";


import Draggable from "gsap/Draggable";
gsap.registerPlugin(Draggable);




function App() {
  return (
  <main>
    <Navbar></Navbar>
    <Welcom ></Welcom>
    <Docs></Docs>
    <Terminal></Terminal>
  </main>
  )
}

export default App;
