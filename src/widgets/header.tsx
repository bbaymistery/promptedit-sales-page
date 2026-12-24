export function Header() {
  return (
    <header className="site-header fixed inset-x-0 top-0 z-20 on-dark bg-night/85 backdrop-blur-lg">
      <div className="wrap flex h-16 items-center justify-between gap-3">
        <a href="#top" className="text-xl font-bold tracking-tight">Prompt<span className="text-logo">Edit</span></a>
        <nav aria-label="Page sections" className="flex items-center gap-8 text-[0.9375rem] font-medium">
          <a href="#make" className="hidden hover:text-logo md:block">What you can make</a>
          <a href="#library" className="hidden hover:text-logo md:block">Templates</a>
          <a href="#faq" className="hidden hover:text-logo md:block">Questions</a>
          <a href="#pricing" className="button min-h-11 px-5 py-2">See pricing</a>
        </nav>
      </div>
    </header>
  );
}
