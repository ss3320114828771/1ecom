import Image from "next/image";
import Button from "@/components/Button";

export default function Products() {
  return (
    <section className="grid md:grid-cols-3 gap-6">
      {[1, 2, 3].map((item) => (
        <div key={item} className="border p-4 rounded animate-rgb">
          <Image
            src="/watchs.jpeg"
            alt="Product"
            width={300}
            height={200}
            className="rounded mb-3"
          />
          <h3 className="text-xl">Product {item}</h3>
          <p className="text-gray-400">$99</p>
          <Button text="Buy Now" />
        </div>
      ))}
    </section>
  );
}
