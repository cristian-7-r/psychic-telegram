import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Phone, Clock, Star, Utensils, Leaf, Wine, Umbrella, CalendarDays } from "lucide-react";
import interior from "@/assets/interior.jpg";
import pasta from "@/assets/pasta.jpg";
import pizza from "@/assets/pizza.jpg";
import seafood from "@/assets/seafood.jpg";
import terrace from "@/assets/terrace.jpg";
import dessert from "@/assets/dessert.jpg";
import cocktail from "@/assets/cocktail.jpg";
import { ReservationForm } from "@/components/ReservationForm";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "La Trattoria Cucina Moderna — Modern Italian in Timișoara" },
      {
        name: "description",
        content:
          "Modern Italian cuisine and seafood in the heart of Timișoara. Handmade pasta, wood-fired pizza, great cocktails and outdoor terrace on Strada Vasile Alecsandri.",
      },
      { property: "og:title", content: "La Trattoria Cucina Moderna" },
      { property: "og:description", content: "Modern Italian cuisine in the heart of Timișoara since 2018." },
      { property: "og:image", content: interior },
      { property: "og:type", content: "restaurant" },
    ],
  }),
  component: Index,
});

const menu = [
  { name: "Tagliatelle al Tartufo", desc: "Fresh egg pasta, black truffle, aged parmigiano", price: "lei 78", img: pasta },
  { name: "Pizza Burrata", desc: "San Marzano, fior di latte, burrata pugliese, basil", price: "lei 62", img: pizza },
  { name: "Frutti di Mare alla Griglia", desc: "Grilled prawns, octopus, calamari, lemon & herbs", price: "lei 115", img: seafood },
  { name: "Tiramisù della Casa", desc: "Mascarpone, savoiardi, espresso, cocoa", price: "lei 38", img: dessert },
];

const reviews = [
  { name: "Andrei P.", rating: 5, text: "The truffle tagliatelle is the best plate of pasta I've had outside of Italy. Service is warm and unhurried — it really feels like a Roman trattoria." },
  { name: "Sofia M.", rating: 5, text: "Terrace under the baroque facades of Piața Unirii at sunset, a Negroni, fresh burrata pizza. This is Timișoara at its most beautiful." },
  { name: "Luca R.", rating: 4, text: "Excellent seafood and a serious wine list. The osso buco was rich and tender. Will absolutely return." },
  { name: "Ioana D.", rating: 5, text: "Generous vegan options that don't feel like an afterthought — the cacio e pepe alternative was outstanding." },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground grain">
      {/* Nav */}
      <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-background/70 border-b border-border/40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#top" className="font-display text-xl tracking-wide">
            La Trattoria <span className="italic text-primary">Cucina Moderna</span>
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#story" className="hover:text-foreground transition">Story</a>
            <a href="#menu" className="hover:text-foreground transition">Menu</a>
            <a href="#gallery" className="hover:text-foreground transition">Gallery</a>
            <a href="#reviews" className="hover:text-foreground transition">Reviews</a>
            <a href="#visit" className="hover:text-foreground transition">Visit</a>
          </nav>
          <ReservationForm
            trigger={
              <button
                className="hidden sm:inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-4 py-2 text-sm hover:opacity-90 transition cursor-pointer"
              >
                <CalendarDays className="w-3.5 h-3.5" /> Reserve
              </button>
            }
          />
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative min-h-screen flex items-end overflow-hidden">
        <img
          src={interior}
          alt="Candlelit interior of La Trattoria Cucina Moderna with vaulted brick ceiling"
          className="absolute inset-0 w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
        <div className="relative max-w-7xl mx-auto px-6 pb-24 pt-40 w-full">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-primary mb-6">
              <span className="h-px w-10 bg-primary" /> Timișoara · Since 2018
            </div>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[0.95] text-balance">
              A modern <em className="text-primary not-italic">italian</em><br />
              story, told in the<br />heart of the city.
            </h1>
            <p className="mt-8 max-w-xl text-lg text-muted-foreground">
              Handmade pasta, wood-fired pizza and Mediterranean seafood — served under
              candlelight and the baroque facades of Piața Unirii.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <ReservationForm
                trigger={
                  <button
                    className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-7 py-3.5 text-sm tracking-wide hover:opacity-90 transition cursor-pointer"
                  >
                    <CalendarDays className="w-4 h-4" /> Reserve a Table
                  </button>
                }
              />
              <a
                href="#menu"
                className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-3.5 text-sm tracking-wide hover:bg-secondary transition"
              >
                View the menu
              </a>
            </div>
            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <Star className="w-4 h-4 fill-gold text-gold" />
                <strong className="text-foreground">4.5</strong> · 1,160+ reviews
              </span>
              <span>lei 40 – 120 per person</span>
              <span>Open until midnight</span>
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section id="story" className="py-28 md:py-36 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-5">
            <img
              src={terrace}
              alt="Outdoor terrace on a cobblestone square in Timișoara at golden hour"
              loading="lazy"
              width={1600}
              height={1100}
              className="rounded-sm shadow-2xl"
            />
          </div>
          <div className="md:col-span-7 md:pl-8">
            <p className="text-xs uppercase tracking-[0.3em] text-primary mb-5">— Our Story</p>
            <h2 className="text-4xl md:text-5xl leading-tight text-balance">
              The story of <em className="text-primary">La Trattoria</em> begins in the summer of 2018.
            </h2>
            <div className="mt-8 space-y-5 text-muted-foreground leading-relaxed">
              <p>
                In 2020 we opened our second chapter — <em>&quot;La Trattoria comes to the heart of the city&quot;</em> —
                a title we hope becomes a bestseller. We promise not to stray too far from the storyline:
                seasonal Italian cooking, a thoughtful wine list, and a room that feels like home.
              </p>
              <p>
                Today, our kitchen is a quiet conversation between traditional recipes from Naples,
                Tuscany and the Adriatic coast, and the produce of the Banat region around us.
              </p>
            </div>
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6">
              {[
                { icon: Utensils, label: "Modern Italian" },
                { icon: Wine, label: "Great cocktails" },
                { icon: Leaf, label: "Vegan options" },
                { icon: Umbrella, label: "Outdoor seating" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-start gap-2">
                  <Icon className="w-5 h-5 text-primary" />
                  <span className="text-sm">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Menu */}
      <section id="menu" className="py-28 md:py-36 px-6 bg-secondary/30">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between flex-wrap gap-6 mb-16">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-primary mb-5">— Il Menù</p>
              <h2 className="text-4xl md:text-6xl text-balance max-w-2xl">
                Cooked simply,<br /> with serious ingredients.
              </h2>
            </div>
            <p className="text-muted-foreground max-w-sm">
              A small selection of signatures. The full menu changes with the season
              and what arrives that morning from our suppliers.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {menu.map((item) => (
              <article key={item.name} className="group">
                <div className="overflow-hidden rounded-sm aspect-[4/5] bg-muted">
                  <img
                    src={item.img}
                    alt={item.name}
                    loading="lazy"
                    width={800}
                    height={1000}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="pt-5 flex justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl">{item.name}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{item.desc}</p>
                  </div>
                  <span className="font-display text-xl text-primary shrink-0">{item.price}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="py-28 md:py-36 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 max-w-2xl">
            <p className="text-xs uppercase tracking-[0.3em] text-primary mb-5">— The Place</p>
            <h2 className="text-4xl md:text-6xl text-balance">
              An evening at La Trattoria.
            </h2>
          </div>
          <div className="grid grid-cols-12 gap-3 md:gap-4">
            <img src={cocktail} alt="Negroni cocktail on a marble bar" loading="lazy" width={1200} height={1400}
              className="col-span-6 md:col-span-4 aspect-[4/5] object-cover rounded-sm" />
            <img src={interior} alt="Trattoria dining room" loading="lazy" width={1600} height={1100}
              className="col-span-6 md:col-span-8 aspect-[4/5] md:aspect-[16/10] object-cover rounded-sm" />
            <img src={pizza} alt="Wood-fired pizza" loading="lazy" width={1200} height={1400}
              className="col-span-6 md:col-span-5 aspect-square object-cover rounded-sm" />
            <img src={terrace} alt="Outdoor terrace in Timișoara" loading="lazy" width={1600} height={1100}
              className="col-span-6 md:col-span-7 aspect-square object-cover rounded-sm" />
            <img src={seafood} alt="Grilled seafood platter" loading="lazy" width={1200} height={1400}
              className="col-span-4 aspect-[4/5] object-cover rounded-sm" />
            <img src={pasta} alt="Truffle tagliatelle" loading="lazy" width={1200} height={1400}
              className="col-span-4 aspect-[4/5] object-cover rounded-sm" />
            <img src={dessert} alt="Tiramisù and espresso" loading="lazy" width={1200} height={1400}
              className="col-span-4 aspect-[4/5] object-cover rounded-sm" />
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="py-28 md:py-36 px-6 bg-secondary/30">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between flex-wrap gap-6 mb-16">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-primary mb-5">— Guestbook</p>
              <h2 className="text-4xl md:text-6xl text-balance max-w-2xl">
                Loved by 1,160+ guests.
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex">
                {[0,1,2,3,4].map(i => <Star key={i} className="w-5 h-5 fill-gold text-gold" />)}
              </div>
              <span className="font-display text-3xl">4.5</span>
              <span className="text-sm text-muted-foreground">on Google</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {reviews.map((r) => (
              <figure key={r.name} className="rounded-sm border border-border bg-card p-8 md:p-10">
                <div className="flex gap-0.5 mb-5">
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                </div>
                <blockquote className="font-display text-2xl md:text-3xl leading-snug text-balance">
                  &quot;{r.text}&quot;
                </blockquote>
                <figcaption className="mt-6 text-sm text-muted-foreground">— {r.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Visit */}
      <section id="visit" className="py-28 md:py-36 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-primary mb-5">— Visit Us</p>
            <h2 className="text-4xl md:text-6xl text-balance">
              In the heart of <em className="text-primary">Timișoara</em>.
            </h2>
            <p className="mt-6 text-muted-foreground max-w-md">
              Steps from Piața Unirii and the Bastion. Walk-ins welcome,
              but we recommend booking for dinner — especially Friday and Saturday.
            </p>

            <dl className="mt-12 space-y-6">
              <div className="flex gap-5">
                <MapPin className="w-5 h-5 text-primary mt-1 shrink-0" />
                <div>
                  <dt className="text-xs uppercase tracking-widest text-muted-foreground">Address</dt>
                  <dd className="mt-1 font-display text-xl">
                    Strada Vasile Alecsandri 5<br />300078 Timișoara, Romania
                  </dd>
                </div>
              </div>
              <div className="flex gap-5">
                <CalendarDays className="w-5 h-5 text-primary mt-1 shrink-0" />
                <div>
                  <dt className="text-xs uppercase tracking-widest text-muted-foreground">Reservations</dt>
                  <dd className="mt-1">
                    <ReservationForm
                      trigger={
                        <button className="font-display text-xl hover:text-primary transition cursor-pointer underline-offset-4 hover:underline">
                          Book Online
                        </button>
                      }
                    />
                    <p className="text-sm text-muted-foreground mt-1">
                      or call <a href="tel:+40742252222" className="hover:text-primary transition">+40 742 252 222</a>
                    </p>
                  </dd>
                </div>
              </div>
              <div className="flex gap-5">
                <Clock className="w-5 h-5 text-primary mt-1 shrink-0" />
                <div>
                  <dt className="text-xs uppercase tracking-widest text-muted-foreground">Hours</dt>
                  <dd className="mt-1 font-display text-xl">
                    Every day · until 12 am<br />
                    <span className="text-base text-accent">Open now</span>
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          <div className="rounded-sm overflow-hidden border border-border min-h-[420px]">
            <iframe
              title="Map to La Trattoria Cucina Moderna"
              src="https://www.google.com/maps?q=Strada+Vasile+Alecsandri+5,+Timi%C8%99oara,+Romania&output=embed"
              className="w-full h-full min-h-[420px] grayscale-[40%]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <footer className="border-t border-border/60 py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between gap-4 text-sm text-muted-foreground">
          <span className="font-display text-base">La Trattoria Cucina Moderna</span>
          <span>© {new Date().getFullYear()} · Strada Vasile Alecsandri 5, Timișoara</span>
        </div>
      </footer>
    </div>
  );
}
