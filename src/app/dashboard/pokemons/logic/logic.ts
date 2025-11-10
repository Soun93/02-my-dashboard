import { PokemonsResponse, SimplePokemon } from "@/pokemons";

export const getPokemons = async(limit = 151, offset = 0) : Promise<SimplePokemon[]> => {
    const data:PokemonsResponse = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`)
    .then( response => response.json());

    const pokemons = data.results.map( pokemon => (
        {
            id: pokemon.url.split("/").at(-2)!,
            name: pokemon.name
        }
    ))

    return pokemons
}
