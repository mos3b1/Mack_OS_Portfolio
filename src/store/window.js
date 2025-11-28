import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import { INITIAL_Z_INDEX, WINDOW_CONFIG } from "#constants/page";

const useWindowStore = create(
  immer((set) => ({
    // Store all windows with their states
    windows: WINDOW_CONFIG,
    
    // Track the next z-index to assign
    nextZIndex: INITIAL_Z_INDEX + 1,

    // Open a window and bring it to front
    openWindow: (windowKey, data = null) => set((state) => {
      //windowkey like safari or photo
      const window = state.windows[windowKey];
      // 'state' = CURRENT state before changes
      //is state { windows: { finder: { isOpen: false, zIndex: 1000 } }, nextZIndex: 1001 }
      // 'set' = function to UPDATE the state
      
      // Update window properties using Immer (direct mutation)
      window.isOpen = true;
      window.zIndex = state.nextZIndex;
      window.data = data ?? window.data;
      
      // Increment z-index counter for next window
      state.nextZIndex++;
    }),

    // Close a window and reset its properties
    closeWindow: (windowKey) => set((state) => {
      const window = state.windows[windowKey];
      
      window.isOpen = false;
      window.zIndex = INITIAL_Z_INDEX;
      window.data = null;
    }),

    // Bring window to front when clicked
    focusWindow: (windowKey) => set((state) => {
      const window = state.windows[windowKey];
      
      window.zIndex = state.nextZIndex;
      state.nextZIndex++;
    }),
  }))
);

export default useWindowStore;

/*
ZUSTAND & IMMER EXPLANATION:

1. ZUSTAND (State Management):
   - Like Redux but simpler - manages global state for your app
   - create() makes a store that any component can use
   - set() function updates the state
   - get() function reads the state

2. IMMER (Mutable Updates):
   - Normally in React, we can't mutate state directly
   - Immer lets us "fake" mutation by creating new state automatically
   - Without Immer: return { ...state, windows: { ...state.windows, [key]: newValue } }
   - With Immer: just do state.windows[key].isOpen = true (much cleaner!)

3. HOW WINDOW MANAGEMENT WORKS:

   INITIAL STATE:
   windows: {
     finder: { isOpen: false, zIndex: 1000, data: null },
     contact: { isOpen: false, zIndex: 1000, data: null },
     // ... etc
   }
   nextZIndex: 1001

   OPENING A WINDOW:
   - User clicks Finder icon in dock
   - openWindow('finder') is called
   - Finder becomes: { isOpen: true, zIndex: 1001, data: null }
   - nextZIndex becomes 1002

   FOCUSING A WINDOW:
   - User clicks on Contact window (already open)
   - focusWindow('contact') is called  
   - Contact zIndex becomes 1002
   - nextZIndex becomes 1003

   CLOSING A WINDOW:
   - User clicks close button on Finder
   - closeWindow('finder') is called
   - Finder becomes: { isOpen: false, zIndex: 1000, data: null }

4. Z-INDEX EXPLANATION:
   - Higher z-index = window appears on top
   - Each new window gets the next available z-index
   - When window is closed, z-index resets to 1000 (base level)
   - This ensures clicked windows always come to front

5. REAL EXAMPLE:
   - Open Finder: zIndex=1001
   - Open Contact: zIndex=1002 (Contact appears over Finder)
   - Click Finder: zIndex=1003 (Finder jumps to front)
   - Close Contact: zIndex=1000 (Contact disappears)
   - Open Safari: zIndex=1004 (Safari appears over Finder)

This creates a realistic window stacking system like a real OS!
*/