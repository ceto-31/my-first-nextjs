import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-4xl font-bold">Hello, World!</h1>

      <Image
        src="/ProfilePink.png"
        alt="Profile Picture"
        width={200}
        height={200}
        className="rounded-full object-cover"
      />
    </div>
  );
}