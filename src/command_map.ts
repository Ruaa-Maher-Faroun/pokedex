import type { State } from "./state.js";

export async function commandMap(state: State): Promise<void> {
  const res = await state.pokeapi.fetchLocations(state.nextLocationsURL ?? undefined);
  state.nextLocationsURL = res.next;
  state.prevLocationsURL = res.previous;

  for (const loc of res.results) {
    console.log(loc.name);
  }
}