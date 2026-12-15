import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

import Counter from "../../components/Counter/Counter";
import SplitFlapText from "../../components/SplitFlapText/SplitFlapText";
import {
  CACHE_TTL_MS,
  getCommits,
  getNumCommits,
} from "../../hooks/commitCount";
import { NerdIcon } from "../../assets/Icons/NerdIcon";

import "./Home.css";
//import Stopwatch from "../Stopwatch/Stopwatch";

export default function Home() {
  const [commitCount, setCommitCount] = useState(0);

  useEffect(() => {
    let cancelled = false;
    let timeout: ReturnType<typeof setTimeout>;

    const refresh = async () => {
      console.log("refresh start", new Date().toISOString());
      const commits = await getCommits("dameerkat13", "times-running-out");

      if (cancelled) {
        console.log("fetched", commits.length, "cancelled:", cancelled);
        return;
      }

      if (commits.length > 0) {
        setCommitCount(getNumCommits(commits));
      }

      timeout = setTimeout(refresh, CACHE_TTL_MS + 1000);
    };

    refresh();

    return () => {
      cancelled = true;
      clearTimeout(timeout);
    };
  }, []);

  return (
    <>
      <div className="div-page-heading">
        <SplitFlapText
          words={["WELCOME", "HELLO THERE", "W3LC0M3"]}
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
          padTo={17}
          style={{
            fontFamily: "inherit",
            fontWeight: "inherit",
          }}
          intro
        />
      </div>

      <div className="div-body-1">
        <div id="website-description" className="div-small-content">
          <p>
            A collection of our coding projects, showcasing our technical
            skills, development experience, and practical applications.
          </p>
        </div>

        <div id="commit-monitor" className="div-small-content div-stats">
          <div className="stat">
            <span className="stat-label">commits</span>
            <Counter
              value={commitCount}
              fontSize={32}
              fontWeight={600}
              duration={0.7}
              bounce={0.2}
              stagger={0.04}
              fade={0.3}
              decimals={0}
              motionBlur
              intro
              tabular
            />
            <span className="stat-sub">all time</span>
          </div>

          <div className="stat">
            <span className="stat-label">projects</span>
            <Counter
              value={0}
              fontSize={32}
              fontWeight={600}
              duration={0.7}
              bounce={0.2}
              stagger={0.04}
              fade={0.3}
              decimals={0}
              motionBlur
              intro
              tabular
            />
            <span className="stat-sub">completed</span>
          </div>
        </div>
      </div>

      <div className="div-body-1 div-projects">
        <div className="div-small-content div-project-card">
          <NerdIcon glyph={"\u{f520}"} />
          <h2>Stopwatch</h2>
          <p className="card-description">A simple stopwatch.</p>
          <NavLink to="/stopwatch" target="_blank" rel="noopener noreferrer">
            View project →
          </NavLink>
        </div>

        <div className="div-small-content div-project-card">
          <NerdIcon glyph={"\u{f520}"} />
          <h2>Stopwatch</h2>
          <p className="card-description">A simple stopwatch.</p>
          <NavLink to="/stopwatch" target="_blank" rel="noopener noreferrer">
            View project →
          </NavLink>
        </div>

        <div className="div-small-content div-project-card">
          <NerdIcon glyph={"\u{f520}"} />
          <h2>Stopwatch</h2>
          <p className="card-description">A simple stopwatch.</p>
          <NavLink to="/stopwatch" target="_blank" rel="noopener noreferrer">
            View project →
          </NavLink>
        </div>
      </div>
    </>
  );
}
