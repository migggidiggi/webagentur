import Link from "next/link";
export default function NotFound() {
  return <main id="inhalt" className="wrap flex min-h-[80svh] flex-col items-start justify-center gap-6 pt-24"><h1 className="display">Diese Seite gibt es nicht.</h1><Link href="/" className="btn">Zur Startseite</Link></main>;
}
