interface Service {
  title: string;
  desc: string;
  /** Site-absolute path of the service page. */
  to: string;
}

/**
 * One list for two readers: the service cards on the home page and the service box under each
 * knowledge-base article, which looks its name up by `ctaPath`. Moved out of index.astro
 * instead of being copied, so the card and the box cannot end up with different names.
 *
 * The truck-fleet page is left out on purpose: the home page gives it a tile of its own, and an
 * entry here would add a second one. The first article about fleets has to split the two roles.
 */
export const SERVICES: Service[] = [
  {
    title: 'Regeneracja baterii trakcyjnych',
    desc: 'Przywracamy pojemność baterii Pb, GEL i AGM bez wymiany na nowe. Diagnostyka, desulfatacja i test końcowy.',
    to: '/regeneracja-baterii-trakcyjnych',
  },
  {
    title: 'Serwis baterii trakcyjnych',
    desc: 'Przeglądy co 1, 3 lub 6 miesięcy, naprawy i wymiana ogniw. Serwis przyjeżdża do baterii, nie odwrotnie.',
    to: '/serwis-baterii-trakcyjnych',
  },
  {
    title: 'Formatowanie i profilaktyka',
    desc: 'Coroczne formatowanie i ładowanie wyrównawcze zatrzymują zasiarczenie, zanim odbierze pojemność.',
    to: '/formatowanie-baterii-trakcyjnych',
  },
  {
    title: 'Szkolenia z eksploatacji',
    desc: 'Praktyczne szkolenia dla operatorów i utrzymania ruchu, na Waszych bateriach i prostownikach.',
    to: '/szkolenia-obsluga-baterii-trakcyjnych',
  },
];
