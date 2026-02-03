type Props = {
  text: string;
};

export default function Button({ text }: Props) {
  return (
    <button className="px-6 py-3 border rounded animate-rgb hover:scale-105 transition">
      {text}
    </button>
  );
}
