"use client";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Copy, Mail, Menu, XIcon } from "lucide-react";
import { useState } from "react";
import Logo from "../branding/logo";
import Link from "next/link";
import { siteNavigation } from "@/content/site-navigation";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { externalLinkProps, isNavActive } from "@/lib/utils/navigation";
import SiteConfig from "@/content/site-config";
import { GoLinkExternal } from "react-icons/go";
import { CopyToClipboard } from "../ui/copy-to-clipboard";
import SocialLinks from "../ui/social-links";

export default function NavigationMobile() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const handleDelayedClose = () => {
    setTimeout(() => setOpen(false), 300);
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        onClick={() => setOpen((prev) => !prev)}
        className="block md:hidden"
        aria-label={open ? "Close menu" : "Open menu"}
      >
        {open ? <XIcon /> : <Menu />}
      </SheetTrigger>
      <SheetContent className="flex flex-col md:hidden">
        <SheetHeader className="mt-1">
          <SheetTitle>
            <Logo onClick={handleDelayedClose} />
          </SheetTitle>
          <SheetDescription>{SiteConfig.title}</SheetDescription>
          <ul className="mt-8 flex flex-col gap-5">
            {siteNavigation
              .filter((link) => link.isShownOnNav)
              .map((link) => {
                const isActive = isNavActive(pathname, link);
                return (
                  <li key={link.title}>
                    <Link
                      href={link.href}
                      onClick={handleDelayedClose}
                      {...externalLinkProps(link.isExternal)}
                      className={cn(
                        "hover:border-b-primary text-primary block w-full border-b-[1px] px-0.5 pb-2 text-base font-semibold duration-300",
                        isActive ? "border-b-primary" : "border-b-primary/10",
                      )}
                    >
                      {link.label}{" "}
                      {link.isExternal && (
                        <GoLinkExternal
                          size={12}
                          className="mb-0.5 inline-block"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
          </ul>
        </SheetHeader>
        <SheetFooter className="items-start">
          <div className="w-full space-y-2 pb-4">
            <h2 className="text-sm font-semibold">Get in Touch</h2>
            <p className="text-muted-foreground text-xs leading-relaxed">
              I&apos;m thrilled to connect with you! Whether you have a project
              in mind, want to collaborate, or simply want to say hello, feel
              free to reach out. You can contact me through the following
              channels.
            </p>
            <div className="flex flex-col items-center py-4 gap-2">
               <SocialLinks className="flex items-center gap-1" />
              <CopyToClipboard
                text={SiteConfig.email}
                className="cursor-pointer text-xs underline underline-offset-3"
              >
                <span className="flex items-center gap-2">
                  <Mail size={14} /> {SiteConfig.email} <Copy size={14} />
                </span>
              </CopyToClipboard>
            </div>
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
