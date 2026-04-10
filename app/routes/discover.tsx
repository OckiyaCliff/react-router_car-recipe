import type { Route } from "./+types/discover";
import styles from "~/styles/index.css?url";

export const links: Route.LinksFunction = () => {
  return [{ rel: "stylesheet", href: styles }]
};

export default function discover() {
  return (
    <div>
      <h1>Discover Page</h1>
      <p>this is the discover page</p>
    </div>
  );
}
