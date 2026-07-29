import type { CampsiteConfig } from "../types";

/**
 * Donaupark Camping Klosterneuburg — honest, source-grounded config.
 * Quelle: campingklosterneuburg.at (raw/digest). Schwestercamping „Tulln" wurde
 * konsequent ausgeschlossen (Bilder/Inhalte mit „Tulln" gehören NICHT hierher).
 * Inhalte stammen v. a. von „Unser Platz" (page 14) + Mobilheime (page 11) + Preise (07).
 */
const IMG = "/campsites/campingklosterneuburg";

const campingklosterneuburg: CampsiteConfig = {
  name: "Donaupark Camping Klosterneuburg",
  shortName: "Donaupark",
  slug: "campingklosterneuburg",
  ort: "Klosterneuburg",
  region: "Niederösterreich",
  brandKind: "ÖAMTC Camping",
  regionLong: "Am Donauradweg · Klosterneuburg · Niederösterreich",

  heroVariant: "center",

  claim: "Camping am Donauradweg, 14 km vor Wien",
  claimEmphasis: "am Donauradweg",
  emailDetail: "euer Stellplatz mit Blick aufs Stift Klosterneuburg",
  intro:
    "Mitten in Klosterneuburg und direkt am Donauradweg findest du 100 ebene Stellplätze unter altem Baumbestand, eine eigene Gaststätte am Platz und die S-Bahn nach Wien nur zwei Gehminuten entfernt.",

  logo: { src: `${IMG}/logo-4e4d24cd02.png`, alt: "Donaupark Camping Klosterneuburg Logo" },

  statement: {
    text: "Zwischen Stift, Donau und Stadt findest du hier deinen Platz im Grünen — und bist in zwei Minuten an der Bahn nach Wien.",
    emphasis: "zwei Minuten an der Bahn",
  },

  pillars: [
    {
      title: "Direkt am Donauradweg",
      text: "Der Platz liegt am Donauradweg mitten in Klosterneuburg — zur S-Bahn nach Wien sind es zwei Gehminuten.",
      image: { src: `${IMG}/hero-4d18af2823.webp`, alt: "Luftaufnahme des Donaupark Camping Klosterneuburg" },
    },
    {
      title: "Gaststätte Koller am Platz",
      text: "Im schattigen Gastgarten gibt es Schmankerln aus Österreichs Küche — samstags wird sogar gegrillt.",
      image: { src: `${IMG}/amenity-38c59f0e57.webp`, alt: "Gastgarten der Gaststätte Koller am Campingplatz" },
    },
    {
      title: "Kinder kommen hier an",
      text: "Ein großer Spielplatz mit Schaukel, Rutsche und Klettergerüst gehört bei uns fest zum Platz dazu.",
      image: { src: `${IMG}/kids-0fa702178b.webp`, alt: "Spielplatz am Donaupark Camping Klosterneuburg" },
    },
  ],

  usps: [
    "100 Stellplätze",
    "Eigene Gaststätte am Platz",
    "Strom & Gratis-WLAN",
    "2 Min zur S-Bahn nach Wien",
    "Hunde willkommen",
    "6 Komfort-Mobilheime",
  ],

  trust: {
    heading: "Stadt, Stift und Donau in Reichweite",
    headingEmphasis: "in Reichweite",
    intro:
      "Das ÖAMTC-Team betreut den Platz am Donauradweg: kurze Wege in die Stadt, eine eigene Gaststätte und ein großer Spielplatz machen Klosterneuburg zum entspannten Standort für Familien und alle, die Wien entdecken wollen.",
  },

  awards: [],

  saison: { von: "März", bis: "November" },

  hero: {
    aerial: { src: `${IMG}/hero-1c62d84552.webp`, alt: "Luftbild des Donaupark Camping Klosterneuburg mit dem Stift im Hintergrund" },
  },

  breather: {
    image: { src: `${IMG}/gallery-cd74ff2ef3.webp`, alt: "Blick über Klosterneuburg mit dem Stift" },
    line: "Mitten in Klosterneuburg — und doch im Grünen.",
  },

  camping: {
    heading: "Dein Platz am Donauradweg",
    intro:
      "100 Stellplätze auf 22.500 m², zwei große Zeltwiesen und alles, was der Campingtag braucht — vom Stromanschluss bis zur Gaststätte Koller direkt am Platz.",
    features: [
      {
        title: "100 Stellplätze im Grünen",
        text: "Auf 22.500 m² verteilen sich ebene Plätze unter hohem Baumbestand — schattig oder sonnig, ganz wie du magst.",
        image: { src: `${IMG}/hero-7e9b2a9312.webp`, alt: "Luftbild der Stellplätze am Donaupark Camping Klosterneuburg" },
      },
      {
        title: "Strom & Kabel-TV",
        text: "Jeder Stellplatz hat einen CEE-Stromanschluss, dazu gibt es gratis Kabel-TV und WLAN am ganzen Areal.",
        image: { src: `${IMG}/gallery-3a768aaff1.webp`, alt: "Wohnmobile auf den Stellplätzen im Frühling" },
      },
      {
        title: "Stellplatz mit Stiftsblick",
        text: "Von vielen Plätzen schaust du über Wiese und Rosen hinauf zum Stift Klosterneuburg.",
        image: { src: `${IMG}/gallery-80adce9875.webp`, alt: "Stellplatz mit Blick auf das Stift Klosterneuburg" },
      },
      {
        title: "Zwei große Zeltwiesen",
        text: "Für Zelte gibt es zwei weitläufige Wiesen mit viel Platz zum Aufbauen und zum Spielen.",
        image: { src: `${IMG}/gallery-967dcc39a3.webp`, alt: "Grüne Zeltwiese am Donaupark Camping Klosterneuburg" },
      },
      {
        title: "Großer Kinderspielplatz",
        text: "Schaukel, Rutsche und Klettergerüst auf weichem Untergrund halten die Kleinen den ganzen Tag auf Trab.",
        image: { src: `${IMG}/hero-947e277af4.webp`, alt: "Großer Spielplatz mit Rutschen am Campingplatz" },
      },
      {
        title: "Gaststätte & Frühstücksshop",
        text: "Die Gaststätte Koller serviert ab 17:30 Uhr die kleine Karte, der Frühstücksshop hat täglich ab 7 Uhr offen.",
        image: { src: `${IMG}/amenity-3a0df7190a.webp`, alt: "Lauschiger Gastgarten der Gaststätte Koller" },
      },
    ],
  },

  mobilheime: {
    heading: "Lieber ein festes Dach?",
    intro:
      "Sechs moderne Komfort-Mobilheime mit 2 bis 4 Betten, kompletter Küche, Bad und eigener Holzterrasse — ideal, wenn du ohne eigenes Equipment anreist. Im Mobilheim sind keine Haustiere möglich.",
    items: [
      {
        name: "Komfort-Mobilheim",
        kind: "2–4 Betten · bis 6 Personen",
        text: "Lichtdurchflutet dank großer Glastür, mit kompletter Küche, gemütlicher Sitzecke und eigener Holzterrasse.",
        image: { src: `${IMG}/accommodation-59b42e18bf.webp`, alt: "Außenansicht eines Komfort-Mobilheims mit Holzterrasse" },
        features: ["Komplette Küche", "1–2 Bäder mit WC", "Holzterrasse", "Bettwäsche mietbar"],
      },
      {
        name: "Wohnen & Kochen",
        kind: "Küche · Sitzecke · TV",
        text: "Offener Wohn- und Essbereich mit voll ausgestatteter Küche und gemütlicher Sitzecke direkt an der Terrasse.",
        image: { src: `${IMG}/accommodation-88b30d4870.webp`, alt: "Wohn- und Essbereich im Mobilheim mit Blick auf die Terrasse" },
      },
      {
        name: "Schlafen",
        kind: "2–4 Betten · 1–2 Bäder",
        text: "Separate Schlafzimmer mit bequemen Betten — Bettwäsche und Handtücher gibt es auf Wunsch dazu.",
        image: { src: `${IMG}/accommodation-6f5c9e3eb9.webp`, alt: "Schlafzimmer mit Doppelbett im Mobilheim" },
      },
    ],
  },

  anreise: {
    heading: "Anreise nach Klosterneuburg",
    modes: [
      {
        title: "Mit dem Auto",
        text: "Über die A1 (Abfahrt St. Christophen) via B19 und B14 nach Klosterneuburg — der Platz ist in der Stadt ausgeschildert. Aus Wien über die A23 und B14.",
      },
      {
        title: "Mit Bahn & Bus",
        text: "Die S-Bahn-Station liegt zwei Gehminuten entfernt: die Bahn nach Wien fährt jede halbe Stunde, der Bus alle zehn Minuten.",
      },
      {
        title: "Mit dem Rad",
        text: "Der Donauradweg führt direkt am Platz vorbei — ein perfekter Etappenstopp Richtung Wien (14 km).",
      },
    ],
  },

  galerie: {
    heading: "Eindrücke aus Klosterneuburg",
    headingEmphasis: "Klosterneuburg",
    intro:
      "Vom Stift über das Erlebnisbad bis zu den Mobilheimen — ein paar Eindrücke aus Klosterneuburg und vom Platz.",
    tag: "März bis November",
    images: [
      { src: `${IMG}/gallery-63a28469de.webp`, alt: "Das Stift Klosterneuburg über der Stadt" },
      { src: `${IMG}/gallery-a8e50feecd.webp`, alt: "Erlebnisbad Happyland in Klosterneuburg" },
      { src: `${IMG}/accommodation-5fe278d15c.webp`, alt: "Überdachte Holzterrasse eines Mobilheims" },
      { src: `${IMG}/accommodation-244c845bdf.webp`, alt: "Essbereich im Komfort-Mobilheim" },
    ],
  },

  booking: {
    heading: "Sichere dir deinen Platz am Donauradweg",
    headingEmphasis: "am Donauradweg",
    intro:
      "Wähle Zeitraum und Personen — das Team meldet sich mit deiner Verfügbarkeit. Anfragen am liebsten per E-Mail.",
    pricesArePlaceholder: false,
    priceNote:
      "Richtpreise Nebensaison für 2 Erwachsene inkl. Fahrzeug · Stellplatz zzgl. Strom € 5 und Ortstaxe € 2,60 pro Person/Nacht (ab 15 J.) · Mobilheim zzgl. Endreinigung € 50 · Hauptsaison Juni–August höher.",
    highlight: {
      title: "Stadtcamping am Donauradweg",
      text: "Donauradweg, Stift und die Bahn nach Wien liegen direkt vor dem Platz.",
    },
    categories: [
      { id: "stellplatz", label: "Wohnwagen & Wohnmobil", perNight: 35, perExtraGuest: 12 },
      { id: "zelt", label: "Zeltplatz", perNight: 35, perExtraGuest: 12 },
      { id: "mobilheim", label: "Komfort-Mobilheim", perNight: 109, perExtraGuest: 12 },
    ],
  },

  kontakt: {
    tel: "+43 2243 25877",
    telHref: "tel:+43224325877",
    mail: "campklosterneuburg@oeamtc.at",
    adresse: "Donaupark Camping · 3400 Klosterneuburg · Niederösterreich",
    coords: { lat: 48.31085, lng: 16.32757 },
  },

  languages: ["DE", "EN"],

  nav: [
    {
      label: "Der Platz",
      href: "#camping",
      children: [
        { label: "Stellplätze", href: "#camping" },
        { label: "Gaststätte", href: "#camping" },
      ],
    },
    { label: "Mobilheime", href: "#mobilheime" },
    {
      label: "Preise & Anreise",
      href: "#booking",
      children: [
        { label: "Preise", href: "#booking" },
        { label: "Anreise", href: "#anreise" },
      ],
    },
  ],
};

export default campingklosterneuburg;
