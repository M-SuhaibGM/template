import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-5xl font-bold mb-4">Welcome to MyApp</h1>
        <p className="text-muted-foreground text-lg mb-8 max-w-md">
          A modern app built with Next.js, Better Auth, Prisma & Shadcn UI.
        </p>
        <Link href="/register">
          <Button size="lg">Get Started</Button>
        </Link>
      </main>
    </div>
  );
}