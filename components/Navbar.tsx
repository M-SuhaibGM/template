"use client";

import Link from "next/link";
import { useSession, signOut } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const { data: session, isPending } = useSession();

  return (
    <nav className="border-b px-6 py-4 flex items-center justify-between">
      <Link href="/" className="text-xl font-bold">
        MyApp
      </Link>
      <div>
        {isPending ? (
          <div className="w-20 h-8 bg-muted animate-pulse rounded" />
        ) : session ? (
          <div className="flex items-center gap-3">
            <Link href="/dashboard">
              <Button variant="default">Dashboard</Button>
            </Link>
            <Button variant="outline" onClick={() => signOut()}>
              Logout
            </Button>
          </div>
        ) : (
          <Link href="/login">
            <Button>Login</Button>
          </Link>
        )}
      </div>
    </nav>
  );
}