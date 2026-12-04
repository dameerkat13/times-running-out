import { useParams } from "react-router-dom";
import { people } from "./People.ts";

export default function PersonDetails() {
    const { id } = useParams();

    const person = people.find(
        (p) => p.id === Number(id)
    );

    if (!person) {
        return <h1>Profile not found!</h1>;
    }

    return (
        <div>
            <h1>{person.name}</h1>            

            <p>{person.description}</p>
        </div>
    );
}