import useWindowStore from "#store/window";
import { useGSAP } from "@gsap/react";
import React, { useLayoutEffect } from "react";
import gsap from "gsap";
import Draggable from "gsap/Draggable";
gsap.registerPlugin(Draggable);

const windowWrapper = (Component, windowKey) => {
  const Wrapper = (props) => {
    const { focusWindow, windows } = useWindowStore();
    const { isOpen, zIndex } = windows[windowKey];
    const ref = React.useRef(null);


    //this is triger isopen when change is automtic work
    useGSAP(() => {
      const el = ref.current;
      

      if (!el || !isOpen) return;

      el.style.display = "block";

      gsap.fromTo(
        el,
        {
          scale: 0.8,
          opacity: 0,
          y: 40,
        },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 0.4,
          ease: "power3.out",
        }
      );
    }, [isOpen]);


    //this is for be the window dragable
    useGSAP(() => {
      const el = ref.current;
      if (!el) return;

     
      
      // FIX: Store the instance and properly initialize
      const instance = Draggable.create(el, {
        type: "x,y", // Explicitly set drag type
        bounds: "body", // Keep within viewport
        onPress: () => {
          
          focusWindow(windowKey);
        },
        onDragStart: () => {
         
        }
      });

      return () => {
      
        if (instance && instance[0]) {
          instance[0].kill(); // Properly kill the instance
        }
      };
    }, []); // Run once when component mounts

    useLayoutEffect(() => {
      const el = ref.current;
      if (!el) return;

      el.style.display = isOpen ? "block" : "none";
    }, [isOpen]);

    return (
      <section
        id={windowKey}
        ref={ref}
        style={{zIndex: zIndex}}
        className="absolute cursor-grab " // Added cursor-move for visual feedback
        onClick={() => focusWindow(windowKey)} 
      >
        <Component {...props} /> 
      </section>
    );
  };

  Wrapper.displayName = `WindowWrapper-${Component.displayName || Component.name || "Component"}`;
  return Wrapper;
};

export default windowWrapper;