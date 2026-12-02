import { useParams } from "react-router-dom";
import { Person } from "./Profile.json";

export default function PersonDetails() {
    const { id } = useParams();

    const person = Person.find(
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