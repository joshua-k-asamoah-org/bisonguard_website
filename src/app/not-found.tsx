import { Button, PageOpening } from "@/components/site/ui";

export default function NotFound() {
  return (
    <PageOpening
      title="We couldn't find that page"
      lead="It may have moved when we rebuilt the site. These are the likeliest places to look."
      actions={
        <>
          <Button href="/">Home page</Button>
          <Button href="/services" kind="outline-light">
            Services
          </Button>
          <Button href="/platforms" kind="outline-light">
            Platforms
          </Button>
        </>
      }
    />
  );
}
