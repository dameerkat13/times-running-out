import "./NavBar.css";
import { NavLink } from "react-router-dom";
import SplitFlapText from "../SplitFlapText/SplitFlapText";
import { NerdIcon } from "../../assets/Icons/NerdIcon";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <SplitFlapText
          words={[
            "TIMES RUNNING OUT",
            "T1M3S RUNN1N6 0U7",
            "Times Running Out",
          ]}
          flipDuration={0.3}
          stagger={0.05}
          charset="alphanumeric"
          flipsPerChar={5}
          order="random"
          align="center"
          tileStyle="minimal"
          tileColor="var(--forest)"
          textColor="var(--ivory)"
          glare={0}
          depth={0.6}
          tileRadius={8}
          gap={1}
          fontSize={16}
          padTo={17}
          style={{
            fontFamily: "inherit",
            fontWeight: "inherit",
          }}
          intro
        />
      </div>
      <ul className="navbar-links">
        <li>
          <NavLink to="/" end>Home</NavLink>
        </li>
        <li>
          <NavLink to="/projects">Projects</NavLink>
        </li>
        <li>
          <NavLink to="/about">About</NavLink>
        </li>
      </ul>
      <ul className="navbar-symbols">
        <li id="nerd-icon">
          <NavLink to="/" end>
            <NerdIcon glyph={"\u{F02DC}"} />
          </NavLink>
        </li>
        <li>
          <NavLink to="/projects">
            <NerdIcon glyph={"\ueae9"}></NerdIcon>
          </NavLink>
        </li>
        <li>
          <NavLink to="/about">
            <NerdIcon glyph={"\uf129"} />
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}
