import SplitFlapText from "../../components/SplitFlapText/SplitFlapText";
import { NavLink } from "react-router-dom";
import { NerdIcon } from "../../assets/Icons/NerdIcon";
import "./Projects.css"

export default function Projects() {
  return (
    <>
        <div className="div-page-heading">
        <SplitFlapText
          words={["PROJECTS", "OUR BABIES", "PR0J3CT$"]}
          cycleDelay={10000}
          flipDuration={0.3}
          stagger={0.05}
          charset="alphanumeric"
          flipsPerChar={5}
          order="random"
          align="center"
          tileStyle="minimal"
          tileColor="var(--black)"
          textColor="var(--ivory)"
          glare={0}
          depth={0.6}
          tileRadius={8}
          gap={1}
          fontSize={42}
          padTo={10}
          style={{
            fontFamily: "inherit",
            fontWeight: "inherit",
          }}
          intro
        />
        
      </div>

      <div className="div-body-1 div-projects">
        <div id="StopWatch" className="div-small-content div-project-card" >
          <NerdIcon glyph={"\u{f520}"} />
          <h2>Stopwatch</h2>
          <p className="card-description">A simple stopwatch.</p>
          <NavLink to="/stopwatch">View project →</NavLink>
        </div>

        <div className="div-small-content div-project-card">
          <NerdIcon glyph={"\u{f520}"} />
          <h2>Stopwatch</h2>
          <p className="card-description">A simple stopwatch.</p>
          <NavLink to="/stopwatch">View project →</NavLink>
        </div>

        <div className="div-small-content div-project-card">
          <NerdIcon glyph={"\u{f520}"} />
          <h2>Stopwatch</h2>
          <p className="card-description">A simple stopwatch.</p>
          <NavLink to="/stopwatch">View project →</NavLink>
        </div>
      </div>
    </>

  );
}

