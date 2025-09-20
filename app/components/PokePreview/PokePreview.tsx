import { use, Suspense, memo } from "react";
import { Link } from "react-router";
import type PokeAPI from "pokedex-promise-v2";

import pokedexData from "@/pokedexData";

import fairyIcon from "@/assets/fairy-icon.png";

import "./PokePreview.css";

function PokePreview({
  pokePromise,
}: {
  pokePromise: Promise<PokeAPI.Pokemon>;
}) {
  const pokeData = use(pokePromise);

  const { id, name, sprites, types } = pokeData;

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
    <Link to={`/pokemon/${id}`} className="poke-preview button">
      <div className="types">{typesIcons}</div>
      <h3>#{id}</h3>
      <h2>{name}</h2>
      <img
        className="preview-sprite"
        src={sprites.front_default ?? undefined}
      />
    </Link>
  );
}

export default memo(PokePreview);
