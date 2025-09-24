import Link from "next/link";

export default function Navbar() {
  return (
    <header className="bg-green-900 text-white p-4">
      <nav className="flex justify-center gap-6 text-lg font-semibold">
        <Link href="/">Home</Link>
        <Link href="/places">Historical Places</Link>
        <Link href="/contact">Contact</Link>
      </nav>
    </header>
  );
}
