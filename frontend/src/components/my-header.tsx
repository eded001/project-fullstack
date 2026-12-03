"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu as MenuIcon, X } from "lucide-react";

export function MyHeader() {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <header className="bg-[#E61E26] sticky top-0 z-50 w-full border-b border-border">
      <div className="mx-auto flex w-full items-center justify-between gap-6 px-4 h-16">
        <Link href="/" className="inline-flex shrink-0 items-center gap-2 font-semibold">
          <Image
            src="/logo-a-verdade.svg"
            alt="A Verdade"
            width={120}
            height={40}
          />
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {/* Navigation links can go here */}
        </nav>

        <div className="hidden shrink-0 items-center gap-2 md:flex">
          <Link href="/form">
            <Button>
              Adicionar
            </Button>
          </Link>
        </div>

        <Button
          type="button"
          className="inline-flex md:hidden "
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="size-5" /> : <MenuIcon className="size-5" />}
        </Button>
      </div>

      {mobileOpen && (
        <div className="flex flex-col gap-4 border-t px-4 py-4 md:hidden">
          <Link href="/form">
            <Button className="w-full justify-start">
              Adicionar
            </Button>
          </Link>
        </div>
      )}
    </header>
  );
}