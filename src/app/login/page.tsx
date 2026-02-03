export default function Login() {
  return (
    <section className="max-w-sm mx-auto space-y-4">
      <h2 className="text-3xl font-bold">Login</h2>
      <input className="w-full p-2 bg-black border rounded" placeholder="Email" />
      <input
        type="password"
        className="w-full p-2 bg-black border rounded"
        placeholder="Password"
      />
      <button className="w-full border px-6 py-2 rounded animate-rgb">
        Login
      </button>
    </section>
  );
}
