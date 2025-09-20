import { Link } from "react-router";
import { Search, House } from "lucide-react";

import Pikachu from "@/components/svg/Pikachu";

import icon from "/icon.svg";

import "./Header.css";

function Header() {
  return (
    <header className="header">
      <img src={icon} className="logo" />
      <span>Pokédex</span>
      <nav>
        <Link to="/">
          <House />
        </Link>
        <Link to="/pokedex" prefetch="intent">
          <Pikachu />
        </Link>
        <button>
          <Search />
        </button>
      </nav>
    </header>
  );
}

export default Header;
