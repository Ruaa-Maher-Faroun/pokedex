import type { State } from "./state.js";

export async function commandCatch(state: State, pokemonName: string): Promise<void> {
  if (!pokemonName) {
    console.log("Please provide a Pokemon name");
    return;
  }

  console.log(`Throwing a Pokeball at ${pokemonName}...`);

  const pokemon = await state.pokeapi.fetchPokemon(pokemonName);

  const chance = Math.random();
  const threshold = pokemon.base_experience / 300;

  if (chance > threshold) {
    console.log(`${pokemonName} was caught!`);
    console.log("You may now inspect it with the inspect command.");
    state.pokedex[pokemon.name] = pokemon;
  } else {
    console.log(`${pokemonName} escaped!`);
  }
}