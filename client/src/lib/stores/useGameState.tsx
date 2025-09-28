import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";

export type GamePhase = "ready" | "playing" | "ended" | "victory";

interface GameState {
  phase: GamePhase;
  
  // Actions
  start: () => void;
  restart: () => void;
  end: () => void;
  victory: () => void;
}

export const useGameState = create<GameState>()(
  subscribeWithSelector((set) => ({
    phase: "ready",

    start: () => {
      console.log("Game starting...");
      set((state) => {
        if (state.phase === "ready") {
          return { phase: "playing" };
        }
        return {};
      });
    },

    restart: () => {
      console.log("Game restarting...");
      set(() => ({ phase: "ready" }));
    },

    end: () => {
      console.log("Game ended (lost)");
      set((state) => {
        if (state.phase === "playing") {
          // Instantly return to start screen
          return { phase: "ready" };
        }
        return {};
      });
    },

    victory: () => {
      console.log("Game won (victory)!");
      set((state) => {
        if (state.phase === "playing") {
          return { phase: "victory" };
        }
        return {};
      });
    },
  }))
);
