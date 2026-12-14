import Aamir from "../../assets/Images/Celestial Hiker Engraving.png";
import Dario from "../../assets/Images/Weaver.jpeg";

export interface Person {
    id: number;
    image: string;
    name: string;
    description: string;
}

export const people: Person[] =[
    {
        id: 1,
        name: "Aamir",
        image: Aamir,
        description: "Dispises Dario for loathing rasins."
    },
    {
        id: 2,
        name: "Dario",
        image: Dario,
        description: "Loathes rasins."
    }
]