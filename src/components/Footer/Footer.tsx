import "./Footer.css";
import { NavLink } from "react-router-dom";
import SplitFlapText from "../SplitFlapText/SplitFlapText";
export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-content">

                <div className="footer-left">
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
                    <p>Created by a Nitwit.</p>
                </div>

                <div className="footer-right">
                    <NavLink to="/" end>Home</NavLink>
                    <NavLink to="/about">About</NavLink>
                    <NavLink to="contact">Contact</NavLink>        
                </div>

            </div>

            <div className="footer-bottom">
                <p>© {new Date().getFullYear()} TIMES RUNNING OUT All rights reserved.</p>
            </div>
        </footer>
    );
}
