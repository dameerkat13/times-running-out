import "./About.css";
import Aamir from "../../assets/Celestial Hiker Engraving.png";
import Dario from "../../assets/Weaver.jpeg";
import { Link } from "react-router-dom";
export default function About() {
  return (
    
    <body>
      <div id="profile-wrap">
        <div id="profile-Aamir">
          <img src={Aamir} alt="Image of Aamir" />
          <p>Hi, I am Aamir</p>
          <Link to={"/Profile/1"}>
                        View Details
                    </Link>
        </div>

        <div id="about-us">
          <p>Embark on a magical journy with us.</p>
        </div>

        <div id="profile-Dario">
          <img src={Dario} alt="Image of Dario" />
          <p>Hi, I am Dario</p>
          <Link to={"/Profile/2"}>
                        View Details
                    </Link>
        </div>
      </div>
    </body>
    
  );
}
