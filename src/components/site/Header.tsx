import { Link } from "@tanstack/react-router";
import { Menu, Phone } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { NAV_LINKS, SITE, whatsappUrl } from "@/lib/site";

import { Logo } from "./Logo";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="container-site flex h-[4.5rem] items-center justify-between gap-4">
        <Link to="/" aria-label={`${SITE.name} home`} className="rounded-lg">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              className="link-underline pb-1 text-sm font-medium text-foreground/75 transition-colors hover:text-primary"
              activeProps={{ className: "text-primary [background-size:100%_1px]", "aria-current": "page" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={SITE.phoneHref}
            className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-primary transition-colors hover:text-gold-ink xl:inline-flex"
          >
            <Phone className="size-4" aria-hidden="true" />
            {SITE.phoneDisplay}
          </a>
          <Button asChild variant="navy" className="hidden h-11 rounded-full px-5 sm:inline-flex">
            <Link to="/enquiry">Book a Free Consultation</Link>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outlineNavy"
                size="icon"
                className="size-11 rounded-full lg:hidden"
                aria-label="Open menu"
              >
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="flex w-[88vw] max-w-sm flex-col gap-0 p-0">
              <div className="border-b border-border px-6 py-5">
                <SheetTitle asChild>
                  <div>
                    <Logo />
                  </div>
                </SheetTitle>
                <SheetDescription className="sr-only">Site navigation</SheetDescription>
              </div>
              <nav aria-label="Mobile" className="flex flex-col px-3 py-4">
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    activeOptions={{ exact: item.to === "/" }}
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-3 py-3.5 font-display text-xl text-foreground/80 transition-colors hover:bg-accent"
                    activeProps={{ className: "bg-accent text-primary", "aria-current": "page" }}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-auto flex flex-col gap-3 border-t border-border bg-ivory px-6 py-6">
                <Button asChild variant="navy" size="xl">
                  <Link to="/enquiry" onClick={() => setOpen(false)}>
                    Book a Free Consultation
                  </Link>
                </Button>
                <div className="grid grid-cols-2 gap-3">
                  <Button asChild variant="outlineNavy" className="h-11 rounded-full">
                    <a href={SITE.phoneHref}>
                      <Phone aria-hidden="true" /> Call
                    </a>
                  </Button>
                  <Button asChild variant="whatsapp" className="h-11 rounded-full">
                    <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                      <WhatsAppIcon /> WhatsApp
                    </a>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
