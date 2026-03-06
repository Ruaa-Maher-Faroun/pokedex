import type { Pokemon } from "./pokeapi.js";
import { getCommands } from "./commands.js";
import { PokeAPI } from "./pokeapi.js";
import { createInterface, type Interface } from "node:readline";
export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
    rl:Interface;
    commands:Record<string,CLICommand>;
    pokeapi:PokeAPI;
    nextLocationsURL: string | null;
    prevLocationsURL: string | null;
    pokedex: Record<string, Pokemon>;
};

export function initState():State{
const commands = getCommands();
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
  });

  return { 
      rl,
      commands,
      pokeapi: new PokeAPI(),
      nextLocationsURL: null,
      prevLocationsURL: null,
      pokedex: {},
      };
}
