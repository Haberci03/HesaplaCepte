export default function PageHeading({ children }: { children: React.ReactNode }) {
  return (
    <h1 className="w-full max-w-2xl text-2xl font-bold tracking-tight sm:text-3xl">
      {children}
    </h1>
  );
}
