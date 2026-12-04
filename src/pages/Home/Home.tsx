//import { Link } from "react-router-dom";
import SplitFlapText from "../../components/SplitFlapText/SplitFlapText";
import Counter from "../../components/Counter/Counter";
import "./Home.css";
import "../../hooks/commitCount.ts"
import { commitCount } from "../../hooks/commitCount.ts";

export default function Home() {
  const commits = commitCount("dameerkat13", "times-running-out")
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
              value={commits ?? 0}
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
    </>
  );
}
