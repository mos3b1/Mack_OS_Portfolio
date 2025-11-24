// Welcome.jsx
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

// ═══════════════════════════════════════════════════════════════
// CONFIGURATION
// ═══════════════════════════════════════════════════════════════
const FONT_WEIGHTS = {
  subtitle: { min: 100, max: 400, default: 100 },
  title: { min: 400, max: 900, default: 400 },
};

// ═══════════════════════════════════════════════════════════════
// RENDER TEXT
// ═══════════════════════════════════════════════════════════════
const renderText = (text, className, baseWeight = 400) => {
  return [...text].map((char, i) => (
    <span
      key={i}
      className={className}
      style={{ 
        fontVariationSettings: `'wght' ${baseWeight}`,
        display: 'inline-block' // IMPORTANT: Required for animations
      }}
    >
      {char === " " ? "\u00A0" : char}
    </span>
  ));
};

// ═══════════════════════════════════════════════════════════════
// SETUP HOVER
// ═══════════════════════════════════════════════════════════════
const setupTextHover = (container, type) => {
  if (!container) {
    console.warn('Container not found');
    return;
  }

  const letters = container.querySelectorAll("span");
  console.log(`Setup hover for ${type}, found ${letters.length} letters`);
  
  if (letters.length === 0) {
    console.warn('No letters found!');
    return;
  }

  const { min, max, default: base } = FONT_WEIGHTS[type];

  const animateLetter = (letter, weight, duration = 0.25) => {
    gsap.to(letter, {
      duration,
      ease: "power2.out",
      fontVariationSettings: `'wght' ${Math.round(weight)}`,
    });
  };

  const handleMouseMove = (e) => {
    const { left } = container.getBoundingClientRect();
    const mouseX = e.clientX - left;

    letters.forEach((letter) => {
      const { left: l, width: w } = letter.getBoundingClientRect();
      const letterCenter = l - left + w / 2;
      const distance = Math.abs(mouseX - letterCenter);
      const intensity = Math.exp(-(distance ** 2) / 2000);
      const weight = min + (max - min) * intensity;
      
      animateLetter(letter, weight, 0.15);
    });
  };

  const handleMouseLeave = () => {
    letters.forEach((letter) => {
      animateLetter(letter, base, 0.5);
    });
  };

  // Add listeners
  container.addEventListener("mousemove", handleMouseMove);
  container.addEventListener("mouseleave", handleMouseLeave);
  
  console.log(`Listeners attached to ${type}`);

  // Return cleanup
  return () => {
    container.removeEventListener("mousemove", handleMouseMove);
    container.removeEventListener("mouseleave", handleMouseLeave);
    console.log(`Cleanup ${type}`);
  };
};

// ═══════════════════════════════════════════════════════════════
// COMPONENT
// ═══════════════════════════════════════════════════════════════
function Welcome() {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);

  useGSAP(() => {
    console.log('useGSAP running');
    console.log('titleRef:', titleRef.current);
    console.log('subtitleRef:', subtitleRef.current);

    const cleanupTitle = setupTextHover(titleRef.current, "title");
    const cleanupSubtitle = setupTextHover(subtitleRef.current, "subtitle");

    // Return cleanup function for useGSAP
    return () => {
      cleanupTitle?.();
      cleanupSubtitle?.();
    };
  }, []); 

  return (
    <section id="welcome">
      {/* ─────────────────────────────────────────────────────── */}
      {/* SUBTITLE */}
      {/* ─────────────────────────────────────────────────────── */}
      <p ref={subtitleRef} className="mb-4">
        {renderText(
          "Hey, I'm Moussaab! Welcome to my",
          "text-3xl font-sans inline-block text-gray-300",
          100  // Starting weight (thin)
        )}
      </p>
      
      {/* ─────────────────────────────────────────────────────── */}
      {/* TITLE */}
      {/* ─────────────────────────────────────────────────────── */}
      <h1 ref={titleRef} className="mt-7">
        {renderText(
          "portfolio",
          "text-9xl font-sans italic inline-block text-white",
          400  // Starting weight (regular)
        )}
      </h1>

      <div className="small-screen mt-12 text-gray-400 text-center max-w-md">
        <p>Move your mouse over the text to see the effect!</p>
      </div>
    </section>
  );
}

export default Welcome;