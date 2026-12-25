import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-svh place-content-center gap-6 text-center">
      <h1 className="title">This page doesn’t exist</h1>
      <Link href="/" className="btn bg-gold-clr-ink mx-auto">Back to Corlane</Link>
    </main>
  );
}
