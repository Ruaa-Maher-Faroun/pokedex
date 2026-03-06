import { CacheEntry } from "./cache_entry";

export class Cache {
    #cache = new Map<string, CacheEntry<any>>();
    #reapIntervalId: NodeJS.Timeout | undefined = undefined;
    #interval: number;

     constructor(interval: number) {
    this.#interval = interval;
    this.#startReapLoop();
  }
    add<T>(key:string,val:T){
        const res : CacheEntry<T> = {
            createdAt:Date.now(),
            val:val 
        }
        this.#cache.set(key, res);
    }
    
    get<T>(key:string):T | undefined{
        const res = this.#cache.get(key);
        if(!res)
            return undefined;
        return res.val as T;
    }
    #reap() {
    for (const [key, entry] of this.#cache.entries()) {
      if (entry.createdAt < Date.now() - this.#interval) {
        this.#cache.delete(key);
      }
    }
  }

  #startReapLoop() {
    this.#reapIntervalId = setInterval(() => {
      this.#reap();
    }, this.#interval);
  }

  stopReapLoop() {
    if (this.#reapIntervalId !== undefined) {
      clearInterval(this.#reapIntervalId);
      this.#reapIntervalId = undefined;
    }
  }
}