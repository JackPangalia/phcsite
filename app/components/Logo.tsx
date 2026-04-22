import Link from "next/link";

type LogoProps = { variant?: "light" | "dark" };

export function Logo({ variant = "dark" }: LogoProps) {
  const text = variant === "light" ? "text-white" : "text-ink";
  return (
    <Link href="/" className="flex items-baseline gap-2 select-none">
      <span className={`font-display font-bold uppercase tracking-wider text-lg ${text}`}>
        Powerhouse
      </span>
      <span className="font-display italic font-semibold text-gold text-lg">
        Exteriors
      </span>
    </Link>
  );
}
