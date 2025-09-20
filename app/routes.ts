import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home/home.tsx"),
  route("/pokedex", "routes/pokedex/pokedex.tsx"),
  route("/pokemon/:id", "routes/pokemon/pokemon.tsx"),
] satisfies RouteConfig;
