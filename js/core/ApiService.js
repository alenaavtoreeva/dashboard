import { POKEMON_TYPES } from '../utils/Constants.js';

export class ApiService {
    constructor() {
        this.baseURL = 'https://pokeapi.co/api/v2';
    }

    async fetchData(url) {
        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return await response.json();
        } catch (error) {
            console.error('API Error:', error);
            return null;
        }
    }

    async getRandomPokemon() {
        const randomId = Math.floor(Math.random() * 898) + 1;
        return await this.fetchData(`${this.baseURL}/pokemon/${randomId}`);
    }

    async getPokemonByNameOrId(query) {
        return await this.fetchData(`${this.baseURL}/pokemon/${query.toLowerCase()}`);
    }

    async getRandomAbility() {
        const randomId = Math.floor(Math.random() * 267) + 1;
        return await this.fetchData(`${this.baseURL}/ability/${randomId}`);
    }

    async getPokemonTypes() {
        const data = await this.fetchData(`${this.baseURL}/type`);
        if (!data) return [];
        
        return data.results.filter(type => 
            !POKEMON_TYPES.EXCLUDED_TYPES.includes(type.name)
        );
    }

    async getPokemonsByType(type) {
        const data = await this.fetchData(`${this.baseURL}/type/${type}`);
        if (!data) return [];
        
        return data.pokemon.slice(0, POKEMON_TYPES.MAX_POKEMONS_PER_TYPE);
    }

    async getPokemonDetails(url) {
        return await this.fetchData(url);
    }

    async getMultiplePokemonDetails(pokemonList) {
        const details = await Promise.all(
            pokemonList.slice(0, 12).map(async (p) => {
                return await this.getPokemonDetails(p.pokemon.url);
            })
        );
        return details.filter(p => p !== null);
    }
}