import { createInterface } from "node:readline";
import { getCommands } from "./commands.js";
import type { State } from "./state.js";
import { PokeAPI } from "./pokeapi.js";
export function cleanInput(input: string): string[] {
    const arr:string[] = input.trim().split(" ").map(e=>e.toLowerCase()).filter(e=>e!="");
    return arr;
}


const commands = getCommands();
const rl = createInterface({ 
    input: process.stdin, 
    output: process.stdout, 
    prompt: "Pokedex > " });
const pokeapi = new PokeAPI();
const state: State = {
  rl,
  commands,
  pokeapi,
  nextLocationsURL: null,
  prevLocationsURL: null,
  pokedex: {},
};

export function startREPL(state: State) {
  state.rl.prompt();
  state.rl.on("line", async (line: string) => {
    const arr = cleanInput(line);
    if (arr.length === 0) {
      state.rl.prompt();
      return;
    }

    const cmd = state.commands[arr[0]];
    if (!cmd) console.log("Unknown command");
    else {
      try { 
        await cmd.callback(state, ...arr.slice(1));
       } catch (e) {
         console.error(e); 
        }
    }

    state.rl.prompt();
  });
}