
import { Service, SalonImage, Hairdresser } from './types';

export const HAIRDRESSERS: Hairdresser[] = [
  { id: '1', name: 'Marco' },
  { id: '2', name: 'Elena' },
  { id: '3', name: 'Sarah' },
];

export const SERVICES: Service[] = [
  {
    id: '1',
    name: 'Waschen & Schneiden',
    price: 21,
    duration: 45,
    description: 'Klassischer Haarschnitt inklusive Beratung, Haarwäsche und Styling.'
  },
  {
    id: '2',
    name: 'Trocken Haarschnitt',
    price: 19,
    duration: 30,
    description: 'Präziser Haarschnitt auf trockenem Haar ohne Wäsche.'
  },
  {
    id: '3',
    name: 'Bart Komplettpflege',
    price: 14,
    duration: 30,
    description: 'Bart waschen, schneiden/trimmen, hochwertiges Bartöl und abschließendes Styling.'
  },
  {
    id: '4',
    name: 'Augenbrauen zupfen',
    price: 6,
    duration: 15,
    description: 'Sanfte Haarentfernung leicht gemacht - professionell und ohne Schmerzen.'
  },
  {
    id: '5',
    name: 'Warmwachs Haarentfernung',
    price: 6,
    duration: 15,
    description: 'Effektive Entfernung unerwünschter Gesichtshaare mit spezialisiertem Warmwachs.'
  },
  {
    id: '6',
    name: 'Waschen & Stylen',
    price: 5,
    duration: 20,
    description: 'Professionelle Haarwäsche mit anschließender Föhnfrisur oder Styling.'
  },
  {
    id: '7',
    name: 'Seiten auf Null (Extra)',
    price: 2,
    duration: 10,
    description: 'Zusatzleistung: Präzises Rasieren der Seiten auf Null mit Messer oder Shaver.'
  },
];

export const GALLERY_IMAGES: SalonImage[] = [
  { url: 'https://picsum.photos/id/1027/800/600', title: 'Modernes Interieur' },
  { url: 'https://picsum.photos/id/1011/800/600', title: 'Styling Station' },
  { url: 'https://picsum.photos/id/64/800/600', title: 'Entspannungsbereich' },
  { url: 'https://picsum.photos/id/145/800/600', title: 'Waschbecken Lounge' },
  { url: 'https://picsum.photos/id/21/800/600', title: 'Detailansicht Produkte' },
  { url: 'https://picsum.photos/id/119/800/600', title: 'Lichtdurchflutetes Studio' },
];

export const TIME_SLOTS = [
  '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'
];
