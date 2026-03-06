import type { State } from "./state.js";

export async function commandMapb(state: State): Promise<void> {
  if (state.prevLocationsURL === null) {
    console.log("you're on the first page");
    return;
  }


  const res = await state.pokeapi.fetchLocations(state.prevLocationsURL);

  state.nextLocationsURL = res.next;
  state.prevLocationsURL = res.previous;

  for (const loc of res.results) {
    console.log(loc.name);
}
}
