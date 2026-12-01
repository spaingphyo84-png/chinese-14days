import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { MobileNav } from "./MobileNav";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="mx-auto w-full max-w-content flex-1 px-4 pb-28 pt-6 sm:px-6 sm:pt-10 md:pb-10">
        {children}
      </main>
      <Footer />
      <MobileNav />
    </div>
  );
}
