"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { ChevronDown, Menu as MenuIcon, X } from "lucide-react";

import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/* Variants                                                                    */
/* -------------------------------------------------------------------------- */

const headerVariants = cva(
  "group/header relative z-50 w-full border-b bg-background text-foreground",
  {
    variants: {
      variant: {
        default: "border-border",
        transparent: "border-transparent bg-transparent",
        bordered: "border-border shadow-sm",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

const headerContentVariants = cva(
  "mx-auto flex w-full items-center justify-between gap-6 px-4",
  {
    variants: {
      size: {
        default: "h-16",
        sm: "h-14",
        lg: "h-20",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
);

/* -------------------------------------------------------------------------- */
/* Header                                                                      */
/* -------------------------------------------------------------------------- */

type HeaderProps = VariantProps<typeof headerVariants> & {
  className?: string;
  children?: React.ReactNode;
};

function Header({ className, variant = "default", ...props }: HeaderProps) {
  return (
    <header
      className={cn(headerVariants({ variant }), className)}
      {...props}
    />
  );
}

/* -------------------------------------------------------------------------- */
/* Content                                                                     */
/* -------------------------------------------------------------------------- */

type ContentProps = VariantProps<typeof headerContentVariants> & {
  className?: string;
  children?: React.ReactNode;
};

function Content({ className, size = "default", children, ...props }: ContentProps) {
  return (
    <div
      className={cn(headerContentVariants({ size }), className)}
      {...props}
    >
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Brand                                                                       */
/* -------------------------------------------------------------------------- */

function Brand({ className, children, href, ...props }: React.ComponentProps<"a">) {
  return (
    <a
      className={cn("inline-flex shrink-0 items-center gap-2 font-semibold", className)}
      href={href}
      {...props}
    >
      {children}
    </a>
  );
}

/* -------------------------------------------------------------------------- */
/* Navigation                                                                  */
/* -------------------------------------------------------------------------- */

function Navigation({ className, children, ...props }: React.ComponentProps<"nav">) {
  return (
    <nav className={cn("hidden items-center gap-6 md:flex", className)} {...props}>
      {children}
    </nav>
  );
}

/* -------------------------------------------------------------------------- */
/* Link                                                                        */
/* -------------------------------------------------------------------------- */

function Link({ className, children, ...props }: React.ComponentProps<"a">) {
  return (
    <a
      className={cn("text-sm font-medium text-muted-foreground transition-colors hover:text-foreground", className)}
      {...props}
    >
      {children}
    </a>
  );
}

/* -------------------------------------------------------------------------- */
/* Menu                                                                        */
/* -------------------------------------------------------------------------- */

const HeaderMenuContext = React.createContext<{
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
} | null>(null);

function useHeaderMenu() {
  const context = React.useContext(HeaderMenuContext);

  if (!context) {
    throw new Error("Header.Menu components must be used inside Header.Menu");
  }

  return context;
}

function Menu({ children, className }: React.ComponentProps<"div">) {
  const [open, setOpen] = React.useState(false);

  return (
    <HeaderMenuContext.Provider value={{ open, setOpen }}>
      <div className={cn("relative", className)}>{children}</div>
    </HeaderMenuContext.Provider>
  );
}

function MenuTrigger({ children, className, ...props }: React.ComponentProps<"button">) {
  const { open, setOpen } = useHeaderMenu();

  return (
    <button
      type="button"
      aria-expanded={open}
      onClick={() => setOpen((value) => !value)}
      className={cn("inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground", className)}
      {...props}
    >
      {children}
      <ChevronDown className={cn("size-4 transition-transform", open && "rotate-180")} />
    </button>
  );
}

function MenuContent({ children, className }: React.ComponentProps<"div">) {
  const { open, setOpen } = useHeaderMenu();

  if (!open) return null;

  return (
    <div
      className={cn(
        "absolute left-0 top-full z-50 mt-2 min-w-48 rounded-md border bg-popover p-2 text-popover-foreground shadow-md",
        className,
      )}
    >
      <div className="flex flex-col gap-1" onClick={() => setOpen(false)}>
        {children}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Actions                                                                     */
/* -------------------------------------------------------------------------- */

function Actions({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div className={cn("hidden shrink-0 items-center gap-2 md:flex", className)} {...props}>
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Mobile                                                                      */
/* -------------------------------------------------------------------------- */

const HeaderMobileContext = React.createContext<{
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
} | null>(null);

function useHeaderMobile() {
  const context = React.useContext(HeaderMobileContext);

  if (!context) {
    throw new Error("Header.Mobile components must be used inside Header");
  }

  return context;
}

function MobileProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);

  return (
    <HeaderMobileContext.Provider value={{ open, setOpen }}>
      {children}
    </HeaderMobileContext.Provider>
  );
}

function MobileTrigger({ className, ...props }: React.ComponentProps<"button">) {
  const { open, setOpen } = useHeaderMobile();

  return (
    <button
      type="button"
      aria-label={open ? "Fechar menu" : "Abrir menu"}
      aria-expanded={open}
      onClick={() => setOpen((value) => !value)}
      className={cn("inline-flex md:hidden", className)}
      {...props}
    >
      {open ? <X className="size-5" /> : <MenuIcon className="size-5" />}
    </button>
  );
}

function MobileContent({ className, children, ...props }: React.ComponentProps<"div">) {
  const { open, setOpen } = useHeaderMobile();

  if (!open) return null;

  return (
    <div
      className={cn("flex flex-col gap-4 border-t px-4 py-4 md:hidden", className)}
      onClick={(event) => {
        if ((event.target as HTMLElement).closest("a")) {
          setOpen(false);
        }
      }}
      {...props}
    >
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Compound Component                                                          */
/* -------------------------------------------------------------------------- */

function HeaderRoot({ children, ...props }: HeaderProps) {
  return (
    <MobileProvider>
      <Header {...props}>{children}</Header>
    </MobileProvider>
  );
}

HeaderRoot.Content = Content;
HeaderRoot.Brand = Brand;
HeaderRoot.Navigation = Navigation;
HeaderRoot.Link = Link;
HeaderRoot.Menu = Menu;
HeaderRoot.MenuTrigger = MenuTrigger;
HeaderRoot.MenuContent = MenuContent;
HeaderRoot.Actions = Actions;
HeaderRoot.MobileTrigger = MobileTrigger;
HeaderRoot.MobileContent = MobileContent;

export { HeaderRoot as Header, headerVariants, headerContentVariants };