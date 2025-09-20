import { Suspense } from "react";
import { useLoaderData } from "react-router";
// import { FixedSizeGrid } from 'react-window';
import type { Route } from "./+types/pokedex";

import pokedexData from "@/pokedexData";
import { range } from "@/utils.jsx";

import PokeSpeciesPreview from "@/components/PokeSpeciesPreview";

import "./Pokedex.css";
import { spec } from "node:test/reporters";

export async function loader({ params }: Route.LoaderArgs) {
  return {
    pokemon: await pokedexData.getPokemonSpeciesList({ limit: 35 }),
  };
}

function Pokedex({ loaderData }: Route.ComponentProps) {
  const { pokemon } = loaderData;

  const previews = pokemon.results.map((species) => {
    return (
      <Suspense fallback={<div className="pokemon-loading" />}>
        <PokeSpeciesPreview
          pokePromise={pokedexData.getPokemonSpeciesByName(species.name)}
          key={species.url}
        />
      </Suspense>
    );
  });

  return (
    <>
      <title>Pokédex</title>
      <hgroup>
        <h1>Pokédex</h1>
        <p>{pokemon.count} Pokémon and counting&hellip;</p>
      </hgroup>
      <div className="pokedex">{previews}</div>
    </>
  );
}

export default Pokedex;
