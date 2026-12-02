import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>
      <Link to="/about">
        <h1>Welcome</h1>
      </Link>
    </div>
  );
}
