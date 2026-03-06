import type { State } from "./state.js";
export async function commandHelp(state: State) {
  console.log("Welcome to the Pokedex!\nUsage:\n");
  for (const key in state.commands) {
    const c = state.commands[key];
    console.log(`${c.name}: ${c.description}`);
  }
}


