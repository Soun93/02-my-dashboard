import { PokemonGrid, PokemonsResponse, SimplePokemon } from "@/pokemons";
import { Metadata } from "next";
import { getPokemons } from "../pokemons/logic/logic";


export const metadata : Metadata = {
    title: 'Pokemons',
    description: 'Lista de primera generación de Pokemons'
}

export default async function Favorites() {

    return (
        <div className="flex flex-col">
            <h1>Pokemons favoritos</h1>
            <PokemonGrid pokemons={ [] } />
        </div>
    );
}