import logoDark from "./logo-dark.svg";
import logoLight from "./logo-light.svg";
import Header from "../components/header";
import Paragraph from "../components/paragraph";

export function Welcome() {
  return (
    <div>
      <Header>Welcome to React Router Car Recipes!</Header>
      <Paragraph>This is the home page.</Paragraph>
    </div>
  )
}