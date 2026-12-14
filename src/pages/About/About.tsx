import SplitFlapText from "../../components/SplitFlapText/SplitFlapText";
import "./About.css";
import Aamir from "../../assets/Images/Celestial Hiker Engraving.png";
import Dario from "../../assets/Images/Weaver.jpeg";
import { Link } from "react-router-dom";
export default function About() {
  return (
    
    <>
        <div className="div-page-heading">
        <SplitFlapText
          words={["ABOUT", "WE SEE YOU!", "@B0UT"]}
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
        <p>Embark on a magical journy with us.</p>
      </div>

      <div className="profile-wrap">
      
        <div className="div-small-content">
            <p>We are two friends that went to the same collage.</p>
        </div>

      </div>
      

      <div className="div-body-1">

        <div className="div-small-content">
          <img src={Aamir} alt="Image of Aamir" />
          <p>Hi, I am Aamir</p>
          <Link to={"/Profile/1"}> View Details </Link>
        </div>

        

        <div className="div-small-content">
          <img src={Dario} alt="Image of Dario" />
          <p>Hi, I am Dario</p>
          <Link to={"/Profile/2"}> View Details </Link>
        </div>

      </div>

    </>
    
  );
}
