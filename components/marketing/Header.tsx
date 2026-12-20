"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { NAV } from "@/lib/site";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`flex items-center gap-2.5 ${className}`} aria-label="ExtractEase home">
      <Image src="/logo.png" alt="" width={36} height={31} priority className="h-8 w-auto" />
      <span className="text-[22px] font-medium tracking-tight">ExtractEase</span>
    </Link>
  );
}

function Dropdown({ label, items, wide }: { label: string; items: { href: string; title: string; desc?: string }[]; wide?: boolean }) {
  return (
    <div className="group relative">
      <button className="flex items-center gap-1.5 py-2 text-[16px] hover:text-brand">
        {label} <ChevronDown size={14} className="transition-transform group-hover:rotate-180" />
      </button>
      <div className={`invisible absolute left-0 top-full z-50 pt-3 opacity-0 transition-all group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 ${wide ? "w-[420px]" : "w-64"}`}>
        <div className="border border-line bg-white p-2 shadow-xl">
          {items.map((i) => (
            <Link key={i.href} href={i.href} className="block px-3 py-2.5 hover:bg-brand-light">
              <div className="text-[15px] font-medium">{i.title}</div>
              {i.desc && <div className="mt-0.5 text-[13px] text-ink-muted">{i.desc}</div>}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [banner, setBanner] = useState(true);
  return (
    <>
      {banner && (
        <div className="relative bg-navy px-10 py-3.5 text-center text-[15px] text-white sm:text-[17px]">
          <span className="mr-2 inline-block bg-trail px-2 py-0.5 font-mono text-[11px] font-bold tracking-widest">NEW</span>
          Introducing Rulebook, governed memory for your extraction agents.{" "}
          <Link href="/products/rulebook" className="text-[#4aa3ff] underline underline-offset-4">Explore Rulebook →</Link>
          <button onClick={() => setBanner(false)} aria-label="Dismiss" className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-white/80 hover:text-white sm:right-8"><X size={18} /></button>
        </div>
      )}
      <header className="sticky top-0 z-50 border-b border-transparent bg-paper/95 backdrop-blur">
        <div className="mx-auto flex h-[92px] max-w-page items-center justify-between px-5 sm:px-8 lg:px-12">
          <div className="flex items-center gap-14">
            <Logo />
            <nav className="hidden items-center gap-9 lg:flex">
              <Dropdown label="Products" items={NAV.products} wide />
              <Dropdown label="Solutions" items={NAV.solutions} />
              <Link href="/customers" className="hover:text-brand">Customers</Link>
              <Link href="/pricing" className="hover:text-brand">Pricing</Link>
              <Dropdown label="Resources" items={NAV.resources} />
            </nav>
          </div>
          <div className="hidden items-center gap-3.5 lg:flex">
            <Link href="/login" className="btn-outline px-6 py-3.5 text-[16px]">Sign in</Link>
            <Link href="/signup" className="btn-primary px-6 py-3.5 text-[16px]">Get started <ArrowRight size={16} /></Link>
          </div>
          <button className="p-2 lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X /> : <Menu />}</button>
        </div>
        {open && (
          <div className="max-h-[75vh] overflow-y-auto border-t border-line bg-paper px-5 pb-6 lg:hidden">
            {[["Products", NAV.products], ["Solutions", NAV.solutions], ["Resources", NAV.resources]].map(([t, items]) => (
              <div key={t as string} className="border-b border-line py-3">
                <div className="eyebrow mb-2">{t as string}</div>
                {(items as { href: string; title: string }[]).map((i) => (
                  <Link key={i.href} href={i.href} onClick={() => setOpen(false)} className="block py-2 text-[17px]">{i.title}</Link>
                ))}
              </div>
            ))}
            <Link href="/customers" onClick={() => setOpen(false)} className="block border-b border-line py-4 text-[17px]">Customers</Link>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <Link href="/login" className="btn-outline">Sign in</Link>
              <Link href="/signup" className="btn-primary">Get started</Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
