import HomeEffects from "./home-effects";

export default function Home() {
  return (
    <main className="construction-page">
      <section className="construction-card">
        <span className="eyebrow">Uma nova fase está chegando</span>
        <h1>Em construção</h1>
        <p className="message">
          Estamos neste exato momento reconstruindo o TabNews, um lugar na
          internet para quem trabalha com tecnologia e precisa consumir
          conteúdos com valor concreto.
        </p>
        <HomeEffects />
        <a
          className="official-link"
          href="https://www.tabnews.com.br/"
          target="_blank"
          rel="noreferrer"
        >
          Visite o TabNews oficial <span aria-hidden="true">↗</span>
        </a>
      </section>
    </main>
  );
}
