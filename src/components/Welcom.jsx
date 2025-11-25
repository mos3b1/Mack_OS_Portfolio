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
        display: 'inline-block', // IMPORTANT: Required for animations
        transition: 'font-variation-settings 0.15s ease' // Fallback smooth transition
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

  // MATHEMATICAL EXPLANATION:
  // intensity = e^(-(distance²) / 2000)
  // 
  // Gaussian (bell curve) function that creates smooth falloff:
  // - distance = 0px (mouse over letter): e^0 = 1.0 (100% intensity)
  // - distance = 30px: e^(-(900)/2000) ≈ 0.64 (64% intensity)
  // - distance = 50px: e^(-(2500)/2000) ≈ 0.29 (29% intensity)
  // - distance = 100px: e^(-(10000)/2000) ≈ 0.007 (negligible)
  //
  // Weight calculation:
  // weight = min + (max - min) × intensity
  // For title (min=400, max=900):
  // - At distance=0: 400 + 500×1.0 = 900 (boldest)
  // - At distance=30: 400 + 500×0.64 = 720 (medium-bold)
  // - At distance=50: 400 + 500×0.29 = 545 (slightly bold)
  // - At distance=100: 400 + 500×0.007 ≈ 404 (almost normal)

  const animateLetter = (letter, weight, duration = 0.25) => {
    gsap.to(letter, {
      duration,
      ease: "power2.out",
      fontVariationSettings: `'wght' ${Math.round(weight)}`,
      // Also animate CSS font-weight as fallback for non-variable fonts
      fontWeight: Math.round(weight),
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
  
  console.log(`✓ Listeners attached to ${type}`);

  // Return cleanup
  return () => {
    container.removeEventListener("mousemove", handleMouseMove);
    container.removeEventListener("mouseleave", handleMouseLeave);
    console.log(`✓ Cleanup ${type}`);
  };
};

// ═══════════════════════════════════════════════════════════════
// COMPONENT
// ═══════════════════════════════════════════════════════════════
function Welcome() {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);

  useGSAP(() => {
    console.log('🚀 useGSAP running');
    console.log('📌 titleRef:', titleRef.current);
    console.log('📌 subtitleRef:', subtitleRef.current);

    // Small delay to ensure DOM is ready
    const timeoutId = setTimeout(() => {
      const cleanupTitle = setupTextHover(titleRef.current, "title");
      const cleanupSubtitle = setupTextHover(subtitleRef.current, "subtitle");

      // Store cleanup functions
      return () => {
        cleanupTitle?.();
        cleanupSubtitle?.();
      };
    }, 100);

    // Return cleanup that clears timeout
    return () => clearTimeout(timeoutId);
  }, []); 

  return (
    <section id="welcome" className="flex flex-col items-center justify-center min-h-screen p-8">
      <style>{`
        /* Import a variable font from Google Fonts */
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap');
        
        /* Or use system variable font */
        #welcome {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
          font-feature-settings: 'cv02', 'cv03', 'cv04', 'cv11';
        }
        
        /* Enable font-variation-settings support */
        #welcome span {
          font-variation-settings: 'wght' var(--weight, 400);
        }
      `}</style>

      {/* ─────────────────────────────────────────────────────── */}
      {/* SUBTITLE */}
      {/* ─────────────────────────────────────────────────────── */}
      <p ref={subtitleRef} className="mb-4 cursor-default">
        {renderText(
          "Hey, I'm Moussaab! Welcome to my",
          "text-3xl font-sans inline-block text-gray-300",
          100  // Starting weight (thin)
        )}
      </p>
      
      {/* ─────────────────────────────────────────────────────── */}
      {/* TITLE */}
      {/* ─────────────────────────────────────────────────────── */}
      <h1 ref={titleRef} className="mt-7 cursor-default">
        {renderText(
          "portfolio",
          "text-9xl font-sans italic inline-block text-white",
          400  // Starting weight (regular)
        )}
      </h1>

      <div className="small-screen mt-12 text-gray-400 text-center max-w-md">
        <p className="text-sm">
          💡 Hover over the text to see the magnetic weight effect!
          <br />
          <span className="text-xs opacity-70">
            Using Gaussian distribution for smooth animation
          </span>
        </p>
      </div>
    </section>
  );
}

export default Welcome;



/*
ANIMATION EXPLANATION:

1. RENDER TEXT:
   - Each character is wrapped in a <span> to animate individually
   - Spaces are converted to non-breaking spaces (&nbsp;)

2. MOUSE MOVEMENT DETECTION:
   - When mouse moves over text, we calculate its X position relative to container
   - For each letter, we find its center position

3. DISTANCE CALCULATION:
   - distance = Math.abs(mouseX - letterCenter)
   - This tells us how far the mouse is from each letter's center

4. INTENSITY CALCULATION (MAGIC FORMULA):
   - intensity = Math.exp(-(distance²) / 2000)
   - This creates a "magnetic" effect where closer letters get more effect
   - Examples:
     * Mouse directly over letter (distance=0): intensity=1.0 (full effect)
     * 30px away: intensity=0.67 (strong effect)
     * 50px away: intensity=0.29 (medium effect)
     * 100px away: intensity=0.007 (almost no effect)

5. FONT WEIGHT CALCULATION:
   - weight = min + (max - min) × intensity
   - For title letters: 400 + (900-400) × intensity
   - This makes letters near mouse become bolder

6. ANIMATION:
   - GSAP smoothly animates the font weight change
   - When mouse leaves, all letters return to normal weight

VISUAL EXAMPLE:
   Text: "Hello"
   Mouse over 'e': 
   - 'e' gets full effect (weight=900)
   - 'h' and 'l' get medium effect (weight=600-700)
   - 'o' gets little effect (weight=400-500)
*/