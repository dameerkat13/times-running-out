import SplitFlapText from "../../components/SplitFlapText/SplitFlapText";

import "./Stopwatch.css";

export default function Stopwatch() {
  return (
    <>
      <div className="div-page-heading">
        <SplitFlapText
          words={["STOPWATCH", "ST0pwaTch", "570PWA7CH"]}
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
    </>
  );
}
