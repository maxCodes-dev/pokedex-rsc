import { use } from "react";

import pokedexData from "@/pokedexData";

import PokePreview from "../PokePreview";

import "./PokeSpeciesPreview.css";
import PokeAPI from "pokedex-promise-v2";

function PokeSpeciesPreview({
  pokePromise,
}: {
  pokePromise: Promise<PokeAPI.PokemonSpecies>;
}) {
  const pokeData = use(pokePromise);

  const { id, name, varieties } = pokeData;
  const defaultVariety = varieties.find((variety) => variety.is_default)!;

  // const pokemonInfo = varieties.map((variety) => variety.pokemon);
  // const pokePromises = pokemonInfo.map((monInfo) =>
  //   pokedexData.getPokemonByName(monInfo.name)
  // );

  // const pokePreviews = pokePromises.map((promise) => (
  //   <PokePreview pokePromise={promise} />
  // ));

  return (
    <PokePreview
      pokePromise={pokedexData.getPokemonByName(defaultVariety.pokemon.name)}
    />
  );
}

export default PokeSpeciesPreview;
