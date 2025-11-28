import { locations } from "#constants/page";

import { create } from "zustand";
import { immer } from "zustand/middleware/immer";

const DEFAULT_LOCATION = locations.work; //work is default location

const useLoactionStote = create(
  immer((set) => ({
    activelocation: DEFAULT_LOCATION,

    setActiveLocation: (location = null) =>
      set((state) => {
        state.activelocation = location ?? DEFAULT_LOCATION;//like work or about .. 
      }),

    resetActiveLocation: () =>
      set((state) => {
        state.activelocation = DEFAULT_LOCATION;
      }),
  }))
);

export default useLoactionStote;
