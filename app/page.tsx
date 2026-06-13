import Image from "next/image";
import {
  Cake,
  Calendar,
  Camera,
  Clock,
  Gift,
  GlassWater,
  Heart,
  MapPin,
  Music,
  PartyPopper,
  Shirt
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Countdown } from "@/components/Countdown";
import { GalleryCarousel } from "@/components/GalleryCarousel";
import { RsvpForm } from "@/components/RsvpForm";

const weddingTarget = "2026-07-17T11:00:00+02:00";

const navItems = [
  ["Program", "#program"],
  ["Místa", "#mista"],
  ["Dress code", "#dress-code"],
  ["Dary", "#dary"],
  ["Galerie", "#galerie"],
  ["RSVP", "#rsvp"]
] as const;

type TimelineItem = {
  time: string;
  title: string;
  detail: string;
  icon: LucideIcon;
};

const timeline: TimelineItem[] = [
  {
    time: "10:30",
    title: "Sraz u TUL",
    detail: "Potkáme se před začátkem obřadu.",
    icon: MapPin
  },
  {
    time: "11:00 - 11:30",
    title: "Obřad",
    detail: "Hlavní část dne a první společné ano.",
    icon: Heart
  },
  {
    time: "11:30 - 12:30",
    title: "Focení a drobné pohoštění",
    detail: "Krátký prostor na fotky, gratulace a něco malého k zakousnutí.",
    icon: Camera
  },
  {
    time: "13:30 - 14:00",
    title: "Sraz ve Žďárku",
    detail: "Přesun do Hostince Zlatá hvězda.",
    icon: MapPin
  },
  {
    time: "14:00",
    title: "Přivítání a zahájení hostiny",
    detail: "Tradice, přípitek a společné zahájení svatební hostiny.",
    icon: GlassWater
  },
  {
    time: "16:00",
    title: "První tanec a klavírní koncert",
    detail: "První tanec novomanželů a chvíle u živé hudby.",
    icon: Music
  },
  {
    time: "17:30",
    title: "Krájení dortu",
    detail: "Sladká část odpoledne.",
    icon: Cake
  },
  {
    time: "18:00",
    title: "Soutěže, zábava a tanec",
    detail: "Večer už bude patřit společné zábavě.",
    icon: PartyPopper
  },
  {
    time: "cca 23:00",
    title: "Ukončení slavnosti",
    detail: "Oficiální zakončení svatebního dne.",
    icon: Clock
  }
];

const galleryImages = [
  {
    src: "/images/IMG-20250320-WA0057.jpg",
    alt: "Leona a David po promoci"
  },
  {
    src: "/images/IMG-20260228-WA0159.jpg",
    alt: "Leona a David na výletě před hradem"
  },
  {
    src: "/images/20251010_211433211.JPG",
    alt: "Společná večerní fotka Leony a Davida"
  },
  {
    src: "/images/IMG-20260210-WA0022.jpg",
    alt: "Leona a David na společné fotografii"
  },
  {
    src: "/images/IMG-20260329-WA0021.jpg",
    alt: "Leona a David ve fitku"
  },
  {
    src: "/images/20250919_170715757.JPG",
    alt: "Leona a David na společném výletě"
  },
  {
    src: "/images/DSC_6200.JPG",
    alt: "Vzpomínka z galerie Leony a Davida"
  },
  {
    src: "/images/IMG-20230610-WA0062.jpg",
    alt: "Leona a David na fotografii z galerie"
  },
  {
    src: "/images/DSC_8923.JPG",
    alt: "Společná vzpomínka Leony a Davida"
  },
  {
    src: "/images/IMG-20250320-WA0052.jpg",
    alt: "Leona a David venku"
  },
  {
    src: "/images/DSC_7002.JPG",
    alt: "Fotka Leony a Davida z galerie"
  },
  {
    src: "/images/20250126_115035847.JPG",
    alt: "Leona a David na cestách"
  }
] as const;

export default function Home() {
  return (
    <>
      <header className="siteHeader">
        <div className="headerInner">
          <a className="brand" href="#uvod" aria-label="Zpět na úvod">
            <Heart aria-hidden="true" size={18} />
            <span>Leona & David</span>
          </a>
          <nav className="navLinks" aria-label="Navigace webu">
            {navItems.map(([label, href]) => (
              <a href={href} key={href}>
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="uvod" aria-labelledby="hero-title">
          <Image
            alt="Leona a David po promoci"
            className="heroImage"
            fill
            priority
            sizes="100vw"
            src="/images/IMG-20250320-WA0057.jpg"
          />
          <div className="heroOverlay" />
          <div className="heroContent">
            <h1 id="hero-title">Leona & David</h1>
            <p className="eyebrow">17. července 2026 · 11:00</p>
            <Countdown targetDate={weddingTarget} />
            <div className="heroActions">
              <a className="primaryLink" href="#rsvp">
                <GlassWater aria-hidden="true" size={18} />
                Potvrdit účast na hostině
              </a>
            </div>
          </div>
        </section>

        <section className="section" id="program">
          <div className="sectionInner">
            <div className="sectionHeader">
              <p className="kicker">Program</p>
              <h2>Jak bude den probíhat</h2>
              <p>
                Časy berte jako orientační osu dne. Nejdůležitější je dorazit
                včas na obřad a pak si společně užít zbytek oslavy.
              </p>
            </div>

            <div className="timeline">
              {timeline.map((item) => {
                const Icon = item.icon;

                return (
                  <article className="timelineItem" key={`${item.time}-${item.title}`}>
                    <time>{item.time}</time>
                    <span className="timelineIcon">
                      <Icon aria-hidden="true" size={20} />
                    </span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.detail}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section softBand" id="mista">
          <div className="sectionInner">
            <div className="sectionHeader compact">
              <p className="kicker">Místa</p>
              <h2>Obřad a hostina</h2>
            </div>
            <div className="infoGrid">
              <article className="infoPanel">
                <Calendar aria-hidden="true" size={24} />
                <p className="panelLabel">Obřad</p>
                <h3>Technická univerzita v Liberci - Budova G</h3>
                <p>Sraz v 10:30, obřad začíná v 11:00.</p>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Technick%C3%A1+univerzita+v+Liberci+Budova+G"
                  rel="noreferrer"
                  target="_blank"
                >
                  Otevřít mapu
                </a>
              </article>

              <article className="infoPanel">
                <MapPin aria-hidden="true" size={24} />
                <p className="panelLabel">Hostina</p>
                <h3>Hostinec Zlatá hvězda, Žďárek</h3>
                <p>Sraz ve Žďárku mezi 13:30 a 14:00.</p>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Hostinec+Zlat%C3%A1+hv%C4%9Bzda+%C5%BD%C4%8F%C3%A1rek"
                  rel="noreferrer"
                  target="_blank"
                >
                  Otevřít mapu
                </a>
              </article>
            </div>
          </div>
        </section>

        <section className="section" id="dress-code">
          <div className="sectionInner dressGrid">
            <div className="sectionHeader compact">
              <p className="kicker">Dress code</p>
              <h2>Prosba pro dámy</h2>
              <p>
                Prosíme, zvolte jiné než čistě bílé nebo černé šaty. Barvy
                nechte klidně podle sebe, modrá a růžová budou jen hezky ladit.
              </p>
            </div>

            <div className="dressPanel">
              <Shirt aria-hidden="true" size={28} />
              <div>
                <p className="panelLabel">Barvy vítány</p>
                <div className="swatches" aria-hidden="true">
                  <span className="swatch blue" />
                  <span className="swatch rose" />
                  <span className="swatch green" />
                  <span className="swatch lavender" />
                  <span className="swatch coral" />
                </div>
              </div>
              <div>
                <p className="panelLabel">Prosíme vynechat</p>
                <div className="swatches" aria-hidden="true">
                  <span className="swatch noWhite" />
                  <span className="swatch noBlack" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section giftBand" id="dary">
          <div className="sectionInner giftGrid">
            <div className="sectionHeader compact">
              <p className="kicker">Svatební dary</p>
              <h2>Co nám udělá radost</h2>
              <p>
                Vzhledem k tomu, že jsme již plně zařízení, někdy až moc,
                budeme rádi především za finanční dary, které můžeme využít
                pro holky, na opravy domácnosti či dovolenou.
              </p>
            </div>

            <article className="giftPanel">
              <Gift aria-hidden="true" size={30} />
              <div className="giftVerse" aria-label="Básnička ke svatebním darům">
                <p>Namísto darů věcných, které doma</p>
                <p>místo hledají, potěší nás finanční</p>
                <p>dary, které se do obálky s přáním</p>
                <p>schovají.</p>
              </div>
            </article>
          </div>
        </section>

        <section className="section softBand" id="galerie">
          <div className="sectionInner">
            <div className="sectionHeader">
              <p className="kicker">Galerie</p>
              <h2>Společné fotky</h2>
              <p>
                Několik vzpomínek, které zůstanou na stránce i po svatbě.
              </p>
            </div>
            <GalleryCarousel images={galleryImages} />
          </div>
        </section>

        <section className="section rsvpBand" id="rsvp">
          <div className="sectionInner rsvpGrid">
            <div className="sectionHeader compact">
              <p className="kicker">RSVP</p>
              <h2>Potvrzení účasti</h2>
              <p>
                Prosíme o vyplnění dotazníku. Pokud vás je víc, vyplňte ho za
                všechny zúčastněné z vaší skupiny, ne jen za sebe.
              </p>
            </div>
            <RsvpForm />
          </div>
        </section>
      </main>

      <footer className="siteFooter">
        <p>Leona & David · 17. 7. 2026</p>
      </footer>
    </>
  );
}
