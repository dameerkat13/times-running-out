import "./About.css"
import Aamir from "../../assets/Celestial Hiker Engraving.png"

export default function About() {
  return (
    <body>
        <div id="profile-wrap">
            <div id="profile-Aamir">
                <img src={Aamir} alt="Image of Aamir"/>
                <p>Hi, I am Aamir</p>
            </div>

            <div id="about-us">
                <p>Embark on a magical journy with us.</p>
            </div>    

            <div id="profile-Dario">
                <p>Hi, I am Dario</p>
            </div>
        </div>
    </body>
  );
  
}
