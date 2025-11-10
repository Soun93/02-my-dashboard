import { PokemonGrid, PokemonsResponse, SimplePokemon } from "@/pokemons";
import { getPokemons } from "./logic/logic";
import { Metadata } from "next";

export const metadata : Metadata = {
    title: 'Pokemons',
    description: 'Lista de primera generación de Pokemons'
}

export default async function PokemonsPage() {

    const pokemons = await getPokemons();

    return (
        <div className="flex flex-col">
            <h1>Pokemon page - estatic</h1>
                <PokemonGrid pokemons={pokemons} />
        </div>
    );
}