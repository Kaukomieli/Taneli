import { createFileRoute } from "@tanstack/react-router";
import taneli1 from "@/assets/taneli-1.json";
import taneli2 from "@/assets/taneli-2.json";
import taneli3 from "@/assets/taneli-3.json";
import taneli4 from "@/assets/taneli-4.json";
import taneli5 from "@/assets/taneli-5.json";
import taneli6 from "@/assets/taneli-6.json";
import taneli7 from "@/assets/taneli-7.json";
import taneli8 from "@/assets/taneli-8.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Taneli – Hapuan urhea mäyräkoira" },
      { name: "description", content: "Tarinoita Tanelista, rohkeasta karkeakarvaisesta mäyräkoirasta, joka seikkailee Hapuan metsissä." },
      { property: "og:title", content: "Taneli – Hapuan urhea mäyräkoira" },
      { property: "og:description", content: "Tarinoita Tanelista, rohkeasta karkeakarvaisesta mäyräkoirasta." },
      { property: "og:image", content: taneli1.url },
    ],
  }),
  component: Index,
});

const chapters = [
  {
    title: "Marjamättäikön salaisuus",
    text: "Eräänä aamuna Taneli törmäsi marjamättäikköön, joka alkoi yhtäkkiä liikkua – paljastuen nauravaiseksi siiliksi, joka säikäytti Tanelin pomppaamaan suoraan sammaleeseen.",
    image: taneli3.url,
  },
  {
    title: "Mutalätäkön makkaratemppu",
    text: "Päivän mittaan Taneli kohtasi liukkaan mutalätäkön, jonka yli hän yritti loikata sankarillisesti, mutta päätyi pyörimään kuin makkara juhannusgrillissä.",
    image: taneli2.url,
  },
  {
    title: "Sammakkoperheen pelastus",
    text: "Silti hän jatkoi matkaansa, pelastaen eksyneen sammakkoperheen ohjaamalla heidät takaisin lammelleen – jokainen kurnutus oli kiitos.",
    image: taneli5.url,
  },
  {
    title: "Kotiinpaluu hämärässä",
    text: "Illan hämärtyessä Taneli palasi kotiin väsyneenä mutta ylpeänä, tietäen että jokainen hassu kompurointi oli osa hänen suurta sankaritarinaansa.",
    image: taneli6.url,
  },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <header className="sticky top-0 z-30 backdrop-blur-md bg-background/70 border-b border-border">
        <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
          <a href="#top" className="flex items-center gap-2 font-semibold tracking-tight">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-[var(--sea-mid)]" />
            Taneli
          </a>
          <div className="hidden sm:flex gap-8 text-sm text-muted-foreground">
            <a href="#tarina" className="hover:text-foreground transition-colors">Tarina</a>
            <a href="#galleria" className="hover:text-foreground transition-colors">Galleria</a>
            <a href="#taneli" className="hover:text-foreground transition-colors">Tietoja</a>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 opacity-30" style={{ background: "var(--gradient-sea)" }} />
        <div className="max-w-6xl mx-auto px-6 pt-20 pb-24 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-[var(--sea-mid)] mb-5">Hapuan metsien sankari</p>
            <h1 className="text-5xl md:text-7xl font-semibold leading-[1.05] tracking-tight">
              Taneli,<br />rohkea<br />
              <span className="text-[var(--sea-deep)]">mäyräkoira.</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-md">
              Häntä tanassa ja kuono täynnä seikkailunhalua – tämä on tarina karkeakarvaisesta urhosta,
              jonka jokainen kompurointi muuttuu sankariteoksi.
            </p>
            <div className="mt-8 flex gap-3">
              <a href="#tarina" className="inline-flex items-center px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium shadow-[var(--shadow-sea)] hover:opacity-90 transition">
                Lue seikkailu
              </a>
              <a href="#galleria" className="inline-flex items-center px-6 py-3 rounded-full border border-border hover:bg-secondary transition">
                Galleria
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-6 rounded-[2rem] -z-10" style={{ background: "var(--gradient-sea)", filter: "blur(40px)", opacity: 0.4 }} />
            <img
              src={taneli1.url}
              alt="Taneli mäyräkoira nojaa värikkääseen virkattuun tyynyyn"
              className="w-full h-[560px] object-cover rounded-[2rem] shadow-[var(--shadow-sea)]"
            />
          </div>
        </div>
      </section>

      {/* Story */}
      <section id="tarina" className="bg-[var(--foam)] py-24">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight mb-16 text-center">
            Suuri sankaritarina
          </h2>
          <div className="space-y-20">
            {chapters.map((c, i) => (
              <article key={c.title} className={`grid md:grid-cols-2 gap-10 items-center ${i % 2 ? "md:[&>div:first-child]:order-2" : ""}`}>
                <div>
                  <img src={c.image} alt={c.title} className="w-full h-[380px] object-cover rounded-2xl shadow-[var(--shadow-sea)]" />
                </div>
                <div>
                  <span className="text-xs uppercase tracking-[0.3em] text-[var(--sea-mid)]">Luku {String(i + 1).padStart(2, "0")}</span>
                  <h3 className="text-2xl md:text-3xl font-semibold mt-3 mb-4 text-[var(--sea-deep)]">{c.title}</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">{c.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="galleria" className="py-24 max-w-6xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-semibold tracking-tight mb-12 text-center">Galleria</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[taneli1, taneli2, taneli3, taneli4, taneli5, taneli6, taneli7, taneli8].map((img, i) => (
            <img
              key={i}
              src={img.url}
              alt={`Taneli ${i + 1}`}
              className={`w-full object-cover rounded-2xl hover:scale-[1.02] transition-transform shadow-md ${i % 3 === 0 ? "h-72" : "h-56"}`}
            />
          ))}
        </div>
      </section>

      {/* About */}
      <section id="taneli" className="py-24" style={{ background: "var(--gradient-sea)" }}>
        <div className="max-w-3xl mx-auto px-6 text-center text-primary-foreground">
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight mb-6">Tietoja Tanelista</h2>
          <p className="text-lg opacity-90 leading-relaxed">
            Taneli on karkeakarvainen mäyräkoira, joka asuu Hapualla. Hänen sydämensä on suurempi kuin
            hänen lyhyet jalkansa, ja jokainen päivä on uusi mahdollisuus seikkailuun – oli kyseessä
            sitten siili, mutalätäkkö tai eksynyt sammakkoperhe.
          </p>
        </div>
      </section>

      <footer className="border-t border-border py-10 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Taneli – Hapuan urhea mäyräkoira
      </footer>
    </div>
  );
}
