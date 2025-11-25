import { techStack } from "#constants/page";
import windowWrapper from "#hoc/windowWrapper";
import { Check, Flag } from "lucide-react";
import React from "react";
import WindowControls from "#components/windowControls"; // ✅ Import PascalCase
const Terminal = () => {
  return (
    <>
      <div id="window-header">
      
        <WindowControls target="terminal" />
        <h2>Tech Stack</h2> {/* Fixed typo */}
      </div>

      <div className="techstack">
        {" "}
        {/* Fixed typo */}
        <p>
          <span className="font-bold">@moussaab % {/* Fixed typo */}</span>
          show tech stack {/* Fixed typo */}
        </p>
        <div className="label">
          <p className="w-32"> Category</p>
          <p>Tecknologies</p>
        </div>
        <ul className="content">
          {techStack.map(({ category, items }) => (
        
              <li className="flex items-center">
                <Check className="check" size={20} />
                <h3>{category}</h3>
                <ul>
                  {items.map((item, i) => (
                    <li key={i}>{item}{i < items.length - 1 && ", "}</li>
                  ))}
                </ul>
              </li>
           
          ))}
        </ul>
        <div className="footnote">
            <p>
                <Check size={20}/>5 of 5 stacks loaded successfully (100%)
            </p>
            <p className="text-black">
                <Flag size={15} fill="black"/>
                Render time:6ms

            </p>
        </div>
      </div>
    </>
  );
};

const TerminalWindow = windowWrapper(Terminal, "terminal");
export default TerminalWindow;

// Real Example Flow:
// App starts → Terminal window exists but isOpen: false → Not visible

// User clicks Terminal dock icon → openWindow('terminal') → isOpen: true

// Terminal window appears with zIndex 1001

// User clicks on Terminal window → focusWindow('terminal') → zIndex becomes 1002

// User clicks close button → closeWindow('terminal') → isOpen: false → Window disappears
