import { dockApps } from "#constants/page";
import { useGSAP } from "@gsap/react";
import React, { useRef } from "react";
import { Tooltip } from "react-tooltip";
import gsap from "gsap";
import useWindowStore from "#store/window";

// Register GSAP plugin
gsap.registerPlugin(useGSAP);

function Dock() {
  const dockRef = useRef(null);
  const {openWindow,closeWindow,focusWindow,windows} = useWindowStore();


  useGSAP(() => {
    const dock = dockRef.current;
    if (!dock) return;

    const icons = dock.querySelectorAll(".dock-icon");
    
    const animateIcon = (mouseX) => {
      const { left } = dock.getBoundingClientRect();//get the left of dock
      
      icons.forEach((icon) => {
        const { left: iconLeft, width } = icon.getBoundingClientRect();//get the left and width of each icon
        const iconCenter = iconLeft - left + width / 2;
        const distance = Math.abs(mouseX - iconCenter);
      
        const intensity = Math.exp(-(distance ** 2.5) / 2000);

        gsap.to(icon, {
          scale: 1 + 0.25 * intensity,
          y: -15 * intensity,
          duration: 0.25,
          ease: "power1.out"
        });
      });
    };

    const handleMouseMove = (e) => {
      const { left } = dock.getBoundingClientRect();
      const mouseX = e.clientX - left;
      animateIcon(mouseX);
    };

    const resetIcon = () => {
      icons.forEach((icon) => {
        gsap.to(icon, {
          scale: 1,
          y: 0,
          duration: 0.25,
          ease: "power1.out"
        });
      });
    };

    const handleMouseLeave = () => {
      resetIcon();
    };

    dock.addEventListener("mousemove", handleMouseMove);
    dock.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      dock.removeEventListener("mousemove", handleMouseMove);
      dock.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  const toggleApp = (id, canOpen) => {
   if(!canOpen) return;//that mean not exist 

   const window = windows[id]; 

   if(window.isOpen){
    closeWindow(id);

   }else{
    openWindow(id);
    

   }

   console.log(windows);
  };

  return (
    <section id="dock">
      <div ref={dockRef} className="dock-container">
        {dockApps.map(({ id, name, icon, canOpen }) => (
          <div key={id} className="relative flex justify-center">
            <button
              type="button"
              className="dock-icon"
              aria-label={name}
              data-tooltip-id="dock-tooltip"
              data-tooltip-content={name}
              data-tooltip-delay-show={150}
              disabled={!canOpen}
              onClick={() => toggleApp(id, canOpen)}
            >
              {/* Fixed: Remove /public/ from path */}
              <img 
                src={`/images/${icon}`} 
                alt={name} 
                loading="lazy" 
                className={canOpen ? "" : "opacity-60"}
              />
            </button>
          </div>
        ))}

        <Tooltip id="dock-tooltip" place="top" className="tooltip"/>
      </div>
    </section>
  );
}

export default Dock;


/*
DOCK ANIMATION EXPLANATION:

1. MOUSE POSITION TRACKING:
   - We track mouse position within the dock container
   - Calculate position relative to dock's left edge

2. ICON POSITION CALCULATION:
   - For each icon, find its center position within the dock
   - iconCenter = iconLeft - dockLeft + iconWidth/2

3. DISTANCE CALCULATION:
   - distance = Math.abs(mouseX - iconCenter)
   - How far mouse is from each icon's center

4. INTENSITY CALCULATION (SAME MAGIC FORMULA):
   - intensity = Math.exp(-(distance²) / 2000)
   - Creates magnetic effect where closer icons react more
   - Examples:
     * Mouse over icon center: intensity=1.0
     * 45px away: intensity=0.37
     * 100px away: intensity=0.007

5. SCALE AND POSITION ANIMATION:
   - scale: 1 + 0.25 × intensity (grows from 1x to 1.25x)
   - y: -15 × intensity (moves up from 0px to -15px)

6. REAL-TIME EXAMPLE:
   Dock with icons at positions: [100, 150, 200, 250]px
   Mouse at position 160px:
   
   Icon at 150px (10px away):
   - intensity = 0.95
   - scale = 1.24, y = -14.25px (big jump)

   Icon at 200px (40px away):
   - intensity = 0.45
   - scale = 1.11, y = -6.75px (medium jump)

   Icon at 250px (90px away):
   - intensity = 0.01
   - scale = 1.00, y = -0.15px (tiny movement)

7. MOUSE LEAVE:
   - All icons smoothly return to original position and scale

EFFECT: Icons near mouse grow bigger and float up, creating a magnetic bubble effect!
*/