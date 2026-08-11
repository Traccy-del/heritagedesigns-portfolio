import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="min-h-[60vh] flex items-center py-28">
      <Container>
        <div className="text-center max-w-lg mx-auto">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent mb-4">404</p>
          <h1 className="text-5xl lg:text-6xl mb-4">Page not found</h1>
          <p className="text-muted mb-8">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button href="/">Go Home</Button>
            <Button href="/work" variant="outline">View Work</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
