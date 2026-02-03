export default function Contact() {
  return (
    <section className="max-w-xl mx-auto space-y-4">
      <h2 className="text-3xl font-bold">Contact Us</h2>
      <input className="w-full p-2 bg-black border rounded" placeholder="Email" />
      <textarea className="w-full p-2 bg-black border rounded" placeholder="Message" />
      <button className="border px-6 py-2 rounded animate-rgb">Send</button>
    </section>
  );
}
