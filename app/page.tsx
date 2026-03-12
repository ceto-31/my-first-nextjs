import Image from "next/image";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 px-4 text-white">
      <div className="absolute top-0 z-0 h-full w-full bg-[radial-gradient(circle_farthest-side_at_50%_50%,#2e1065,transparent)] opacity-50"></div>

      <div className="z-10 flex flex-col items-center gap-8 text-center">
        <div className="relative group">
          <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-pink-600 to-purple-600 opacity-75 blur transition duration-1000 group-hover:opacity-100"></div>
          <div className="relative h-48 w-48 overflow-hidden rounded-full border-2 border-zinc-800 bg-zinc-900">
          <Image
            src="/ProfilePink.png"
            alt="Profile Picture"
            fill
            className="object-cover object-[20%_top]" 
            />
          </div>
        </div>

        <div className="space-y-2">
          <h1 className="bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent sm:text-6xl">
            Hello, I'm Aniceto
          </h1>
          <p className="text-lg text-zinc-400">
            Future Full-Stack Developer | Building something amazing.
          </p>
        </div>

        <div className="flex gap-4">
          <a
            href="https://github.com/ceto-31"
            target="_blank"
            className="rounded-full bg-white px-8 py-3 font-semibold text-black transition-all hover:bg-zinc-200 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]"
          >
            GitHub
          </a>
        </div>
      </div>
    </main>
  );
}