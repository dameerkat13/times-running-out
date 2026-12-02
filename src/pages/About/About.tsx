import "./About.css"
import Aamir from "../../assets/Celestial Hiker Engraving.png"
import Dario from "../../assets/Weaver.jpeg"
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
                <img src={Dario} alt="Image of Aamir"/>
                <p>Hi, I am Dario</p>                
            </div>
        </div>
    </body>
  );
  
}
