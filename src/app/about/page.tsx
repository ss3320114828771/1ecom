import Image from "next/image";

export default function About() {
  return (
    <section className="max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold mb-4">About Us</h2>
      <Image
        src="/sss.jpeg"
        alt="About"
        width={400}
        height={250}
        className="rounded animate-rgb mb-4"
      />
      <p className="text-gray-300">
        We create high-quality modern e-commerce platforms.
      </p>
    </section>
  );
}
