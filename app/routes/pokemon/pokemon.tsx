import type { Route } from "./+types/pokemon";

import { use, Suspense } from "react";

import { capitalizeWords } from "@/utils";
import pokedexData from "@/pokedexData";

import fairyIcon from "@/assets/fairy-icon.png";

import "./pokemon.css";

export async function loader({ params }: Route.LoaderArgs) {
  return {
    speciesData: await pokedexData.getPokemonSpeciesByName(Number(params.id)),
    pokeData: await pokedexData.getPokemonByName(Number(params.id)),
  };
}

// export function HydrateFallback() {
//   return <div>Loading...</div>;
// }

function Pokemon({ loaderData }: Route.ComponentProps) {
  const { speciesData, pokeData } = loaderData;
  const { name, id, genera, varieties } = speciesData;
  const { sprites, types } = pokeData;

  const typesIcons = types.map((type) => (
    <Suspense fallback={<div className="type-loading" />}>
      <img
        className="type-icon"
        src={
          type.type.name === "fairy"
            ? fairyIcon
            : use(pokedexData.getTypeByName(type.type.name))?.sprites[
                "generation-v"
              ]["black-white"].name_icon!
        }
      />
    </Suspense>
  ));

  return (
    <>
      <title>{capitalizeWords(name)}</title>
      <div className="pokemon-info">
        <hgroup>
          <h1>{name}</h1>
          <p>{genera.find((value) => value.language.name === "en")!.genus}</p>
        </hgroup>
        <img
          className="viewer-sprite"
          src={sprites.front_default ?? undefined}
        />
        <div className="types">{typesIcons}</div>
      </div>
    </>
  );
}

export default Pokemon;
