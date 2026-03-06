import { Cache } from "./cache_class.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  private cache: Cache;

  constructor(cacheInterval: number = 1000 * 60 * 5) {
    this.cache = new Cache(cacheInterval);

  }
  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL ?? `${PokeAPI.baseURL}/location-area`;
    const cached = this.cache.get<ShallowLocations>(url);
    if (cached) {
      return cached;
    }
    const res = await fetch(url);
    const data = await res.json();
    return data;
  }
    

  async fetchLocation(locationName: string): Promise<Location> {
    const url = `${PokeAPI.baseURL}/location-area/${locationName}`;
    
    const cached = this.cache.get<Location>(url);
    if (cached) {
      return cached;
    }
    const res = await fetch(`${PokeAPI.baseURL}/location-area/${locationName}`);
    const data = await res.json();
    return data;
  }
  async fetchPokemon(pokemonName: string): Promise<Pokemon> {
  const url = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;

  const cached = this.cache.get<Pokemon>(url);
  if (cached) {
    return cached;
  }

  const res = await fetch(url);
  const data = await res.json();

  this.cache.add(url, data);
  return data;
}
}

export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: {
    name: string;
    url: string;
  }[];
};

export type Location = {
  id: number;
  name: string;
  pokemon_encounters: {
    pokemon:{
    name:string;
    url:string;
    };
  }[];
};

export type Pokemon = {
   id: number;
  name: string;
  height: number;
  weight: number;
  base_experience: number;
  stats: {
    base_stat: number;
    stat: {
      name: string;
    };
  }[];
  types: {
    type: {
      name: string;
    };
  }[];
};