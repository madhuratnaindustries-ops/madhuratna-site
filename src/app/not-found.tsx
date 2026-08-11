import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center bg-white py-24">
      <Container className="text-center">
        <p className="font-display text-7xl font-extrabold text-orange-600">
          404
        </p>
        <h1 className="mt-4 font-display text-2xl font-bold text-slate-900">
          Page not found
        </h1>
        <p className="mt-3 text-slate-600">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <div className="mt-8 flex justify-center">
          <Button href="/">Back to Home</Button>
        </div>
      </Container>
    </section>
  );
}
