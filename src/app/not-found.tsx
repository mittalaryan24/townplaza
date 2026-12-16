import Link from "next/link";
import Crown from "@/components/Crown";
export default function NotFound() {
  return (
    <div className="container-x py-36 text-center">
      <Crown />
      <h1 className="display text-6xl sm:text-7xl mt-8">This page has <em className="text-gold-deep">checked out.</em></h1>
      <p className="lede mt-5">The page you&apos;re looking for doesn&apos;t exist.</p>
      <Link href="/" className="btn btn-dark mt-10">Return home</Link>
    </div>
  );
}
