import { Button, PageHero } from "../components/ui";

export default function NotFound() {
  return (<><PageHero title="Page not found" text="That address does not exist on this site." /><div className="wrap section"><Button to="/" variant="pine">Go to homepage</Button></div></>);
}
