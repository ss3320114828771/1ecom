import Image from "next/image";
import Button from "@/components/Button";

export default function Home() {
  return (
    <section className="text-center space-y-6">
      <Image
        src="/sajid.jpeg"
        alt="Profile"
        width={180}
        height={180}
        className="mx-auto rounded-full animate-rgb"
      />
      <h1 className="text-4xl font-bold">Modern E-Commerce Website</h1>
      <p className="text-gray-400">
        Built with Next.js, Tailwind CSS & TypeScript
      </p>
      <Button text="Shop Now" />
    </section>
  );
}
