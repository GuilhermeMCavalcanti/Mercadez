import SearchBar from '../layout/SearchBar';

export default function Hero() {
  return (
    <section className="bg-brand-400">
      <div className="mx-auto flex max-w-page items-center justify-center gap-12 px-4 py-12 sm:px-6 lg:py-16 max-md:flex-col max-md:text-center">
        <img src="/images/icons/precinho_sem_fundo.png" alt="" className="w-56 max-md:hidden lg:w-64" />
        <div className="w-full max-w-xl">
          <h1 className="text-balance text-3xl font-extrabold sm:text-display">
            Mercadez<br />O mercado nota dez!
          </h1>
          <p className="mb-6 mt-3 text-lg text-strong">
            Compare preços dos supermercados da sua região e economize em cada compra.
          </p>
          <SearchBar variant="hero" />
        </div>
      </div>
    </section>
  );
}
