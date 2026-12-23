// Editable content for the "Tourism Marketing" service page.
// Every section is a plain block: edit the text, add or remove items, or swap an image file under ./photos.
// Sections render in this order: intro, images, steps, posts, subs. Services only: no prices, no phone.
import hero from './photos/hero.webp';
import bgTourism from './photos/bg-tourism.webp';
import bgStudents from './photos/bg-students.webp';
import sitebg from './photos/sitebg.webp';
import bgMedical from './photos/bg-medical.webp';

type L<T> = { ar: T; en: T };

// Hotel and resort packages shown inside the Tourism Marketing page.
// The owner fills this list when the prices are approved; every card takes the same shape.
// price: number in EGP. priceUnit 'package' = price for the whole stay, 'night' = per night.
// image: import a photo in ./photos and pass it here, or leave null for a placeholder frame.
export type HotelPackage = {
    id: string;
    name: L<string>;
    place: L<string>;
    nights: number;
    price: number | null;
    priceUnit: 'package' | 'night';
    includes: L<string>[];
    image: string | null;
};

import tourismData from '../content/tourism.json';

// Content lives in content/tourism.json so it can be edited from the control panel.
export const HOTEL_PACKAGES: HotelPackage[] = (tourismData as any).packages as HotelPackage[];

export const TOURISM = (tourismData as any) as {
    intro: L<{ lead: string; body: string }>;
    images: { src: string; cap: L<string> }[];
    steps: L<{ t: string; d: string }[]>;
    posts: { date: string; tag: L<string>; t: L<string>; d: L<string> }[];
    subs: L<{ t: string; d: string }[]>;
    labels: L<{ images: string; steps: string; posts: string; subs: string; ask: string; packages: string; pkgEmpty: string; pkgName: string; pkgPlace: string; pkgNights: string; pkgPrice: string; pkgInc: string; pkgPhoto: string; pkgAsk: string; pkgPerNight: string; pkgPerPackage: string }>;
};
