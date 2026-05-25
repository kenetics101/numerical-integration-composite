export function Header() {
  return (
    <header className="bg-primary text-primary-foreground py-8">
      <div className="container mx-auto px-4 max-w-5xl">
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-2">
          Numerical Integration
        </h1>
        <h2 className="text-xl md:text-2xl text-center opacity-90">
          Composite Simpson&apos;s 3/8 Rule
        </h2>
        <p className="text-center mt-4 opacity-80 max-w-2xl mx-auto">
          A numerical method for approximating definite integrals using cubic polynomial interpolation
        </p>
      </div>
    </header>
  )
}
