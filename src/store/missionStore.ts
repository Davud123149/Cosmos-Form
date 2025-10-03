import { create } from "zustand";

interface MissionState {
  planet: string;
  date: string;
  missionType: string;
  job: string;
  crewCount: number;
  crewAvgExperience: number;
  rocket: string;
  load: number;
  supplies: string[];

  setPlanet: (planet: string) => void;
  setDate: (date: string) => void;
  setMissionType: (type: string) => void;
  setJob: (job: string) => void;
  setCrewCount: (count: number) => void;
  setCrewAvgExperience: (exp: number) => void;
  setRocket: (rocket: string) => void;
  setLoad: (load: number) => void;
  setSupplies: (supplies: string[]) => void;
}

export const useMissionStore = create<MissionState>((set) => ({
  planet: "",
  date: "",
  missionType: "",
  job: "",
  crewCount: 3,
  crewAvgExperience: 5,
  rocket: "",
  load: 0,
  supplies: [],

  setPlanet: (planet) => set({ planet }),
  setDate: (date) => set({ date }),
  setMissionType: (missionType) => set({ missionType }),
  setJob: (job) => set({ job }),
  setCrewCount: (crewCount) => set({ crewCount }),
  setCrewAvgExperience: (crewAvgExperience) => set({ crewAvgExperience }),
  setRocket: (rocket) => set({ rocket }),
  setLoad: (load) => set({ load }),
  setSupplies: (supplies) => set({ supplies }),
}));
