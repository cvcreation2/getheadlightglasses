import { Product, Testimonial } from './types';

// Provided Images
const IMG_VISOR_CLIP = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTgB4EbwDjZjB0yM7KmG6D9E3GBDGcALxj6A&s';
const IMG_GLASSES_STD = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRVkTxhgSWBvxm-T2BDyNM1Nts3a80Cd5dRA&s';
const IMG_GLASSES_ALT = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgN9uCqx_3RSCHI7RBFJPCjrogENIjAEMVCA&s';
const IMG_DETAIL_1 = 'https://getheadlightglasses.co.uk/cdn/shop/files/1_32cd1819-f246-4516-bd4f-b53439e7db01.webp?v=1767224469&width=1445';
const IMG_DETAIL_2 = 'https://getheadlightglasses.co.uk/cdn/shop/files/2_e2ee257b-572c-49a4-a475-93bb6c572813.webp?v=1767224469&width=1445';
const IMG_ACC_1 = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkMqAPODRjYsuratkqDm6WHXDaibHe5Y7Rog&s';
const IMG_MAIN = 'https://m.media-amazon.com/images/I/71ibUyODAwL._AC_UY351_.jpg';
const IMG_ACC_2 = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSH1uxShvTXZsyAGwaMqfnc59CzT_bFDY4JWw&s';
const IMG_ACC_3 = 'https://m.media-amazon.com/images/I/51tx8+6GywL._AC_UY1000_.jpg';
const IMG_ACC_4 = 'https://img.fruugo.com/product/7/82/2129353827_0340_0340.jpg';
const IMG_CLIP_ON = 'https://m.media-amazon.com/images/I/61MccXS8TrL._AC_UY350_.jpg';
const IMG_BUNDLE = 'https://getheadlightglasses.co.uk/cdn/shop/files/xmas_bundle.png?v=1733772192&width=533';
const IMG_SALE_BANNER = 'https://getheadlightglasses.co.uk/cdn/shop/files/sale.png?v=1767224469&width=1445';

// PRICES IN USD
export const PRODUCTS: Product[] = [
  {
    id: '1',
    title: '2 x SunVisor Clip (For Headlight Glasses™)',
    price: 12.99,
    originalPrice: 19.99,
    savePercent: 37,
    image: IMG_VISOR_CLIP,
    tag: 'SAVE 37%',
    rating: 4.5
  },
  {
    id: '2',
    title: 'airoto™ Quickly Inflate Anything in Minutes',
    price: 59.99,
    originalPrice: 119.99,
    savePercent: 44,
    image: IMG_ACC_4,
    tag: 'UP TO 52% OFF',
    rating: 4.5
  },
  {
    id: '3',
    title: 'Anti-Fog Car Glass Coating',
    price: 18.99,
    originalPrice: 26.99,
    savePercent: 30,
    image: IMG_DETAIL_2,
    tag: 'SAVE 30%',
    rating: 4
  },
  {
    id: '4',
    title: 'Car Cane™ - 4 in 1 Door Handle',
    price: 15.99,
    originalPrice: 29.99,
    savePercent: 47,
    image: IMG_ACC_1,
    tag: 'SAVE 47%',
    rating: 5
  },
  {
    id: '5',
    title: 'ClearVision™ Ultimate Clarity in Any Weather',
    price: 24.99,
    originalPrice: 49.99,
    savePercent: 49,
    image: IMG_GLASSES_STD,
    tag: 'SAVE 49%',
    rating: 5
  },
  {
    id: '6',
    title: 'Clip on Headlight Glasses™ BOGO',
    price: 24.99,
    originalPrice: 49.99,
    savePercent: 33,
    image: IMG_CLIP_ON,
    tag: 'SAVE 33%',
    rating: 4.5
  },
  {
    id: '7',
    title: 'FastPlug™ – Tire puncture repair kit',
    price: 64.99,
    originalPrice: 160.00,
    savePercent: 61,
    image: IMG_ACC_3,
    tag: 'SAVE 61%',
    rating: 4.5
  },
  {
    id: '8',
    title: 'FREE Cleaning Cloths',
    price: 0.00,
    originalPrice: 0.00,
    savePercent: 0,
    image: IMG_DETAIL_1,
    rating: 5
  },
  {
    id: '9',
    title: 'Free Protective Cases',
    price: 0.00,
    originalPrice: 0.00,
    savePercent: 0,
    image: IMG_DETAIL_2,
    rating: 5
  },
  {
    id: '10',
    title: 'Gel Enhanced Car Seat Cushion',
    price: 29.99,
    originalPrice: 65.00,
    savePercent: 54,
    image: IMG_ACC_2,
    tag: 'SAVE 54%',
    rating: 4.5
  },
  {
    id: '11',
    title: 'Glasses Cleaning Tool',
    price: 8.99,
    originalPrice: 8.99,
    savePercent: 0,
    image: IMG_DETAIL_2,
    rating: 4
  },
  {
    id: '12',
    title: 'GRIPSTANDER™ | CAR ASSIST HANDLE',
    price: 29.99,
    originalPrice: 29.99,
    savePercent: 0,
    image: IMG_ACC_1,
    rating: 4.5
  },
  {
    id: '13',
    title: 'Headlight Glasses™ Pink Night Edition',
    price: 29.99,
    originalPrice: 49.99,
    savePercent: 39,
    image: IMG_GLASSES_ALT,
    tag: 'SAVE 39%',
    rating: 5
  },
  {
    id: '14',
    title: 'Headlight Glasses™ with GlareCut Technology',
    price: 24.99,
    originalPrice: 49.99,
    savePercent: 50,
    image: IMG_MAIN,
    tag: 'SAVE 50%',
    rating: 5
  },
  {
    id: '15',
    title: 'Headlight Glasses™ with GlareCut Technology Bundle',
    price: 29.99,
    originalPrice: 59.99,
    savePercent: 58,
    image: IMG_BUNDLE,
    tag: 'SAVE 58%',
    rating: 5
  },
  {
    id: '16',
    title: 'HeadlightVisor™ with GlareCut Technology',
    price: 32.99,
    originalPrice: 49.99,
    savePercent: 37,
    image: IMG_VISOR_CLIP,
    tag: 'SAVE 37%',
    rating: 4.5
  },
  {
    id: '17',
    title: 'Panoramic Rear-View Mirror (Clip On)',
    price: 24.99,
    originalPrice: 38.00,
    savePercent: 33,
    image: IMG_ACC_2,
    tag: 'SAVE 33%',
    rating: 4.5
  },
  {
    id: '18',
    title: 'Polarized Motorcycle Sunglasses™ BOGO',
    price: 39.99,
    originalPrice: 65.00,
    savePercent: 39,
    image: IMG_GLASSES_STD,
    tag: 'SAVE 39%',
    rating: 5
  },
  {
    id: '19',
    title: 'R40 Laser & Radar Detector™',
    price: 34.99,
    originalPrice: 79.99,
    savePercent: 56,
    image: IMG_ACC_4,
    tag: 'SAVE 56%',
    rating: 4
  },
  {
    id: '20',
    title: 'SafeDrive™ Breathalyzer',
    price: 32.99,
    originalPrice: 49.99,
    savePercent: 37,
    image: IMG_ACC_3,
    tag: 'SAVE 37%',
    rating: 4.5
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Brenda Voltaire Ripp',
    text: "I was skeptical because buying from FB ad you don't know what is gonna show up. I loved them so much I immediately ordered a 2nd pair for my husband. They work!",
    rating: 5,
    image: 'https://picsum.photos/id/64/100/100'
  },
  {
    id: 't2',
    name: 'Nancy Bowman Dinsmore',
    text: "I used mine last night in the rain. Made a world of difference.",
    rating: 5,
    image: 'https://picsum.photos/id/65/100/100'
  },
  {
    id: 't3',
    name: 'Mike J.',
    text: "These glasses restored my confidence in night driving. The clarity they provide, especially on poorly lit roads, is remarkable.",
    rating: 5,
    image: 'https://picsum.photos/id/91/100/100'
  }
];

export const FAQ_ITEMS = [
  { q: 'Can I wear with or without glasses? Will they fit?', a: 'Yes! They are designed to fit comfortably over prescription glasses or can be worn alone.' },
  { q: 'Are the headlight glasses legal for driving?', a: 'Absolutely. They are fully compliant with driving regulations.' },
  { q: 'What about Cataract Surgery?', a: 'Many customers who have had cataract surgery find these extremely helpful for reducing glare.' },
  { q: 'Work on Sun glare? Rain? Snow? Fog?', a: 'Yes, GlareCut technology works in all weather conditions to improve contrast and reduce glare.' },
];

export const GALLERY_IMAGES = [
    IMG_MAIN,
    IMG_DETAIL_1,
    IMG_DETAIL_2,
    IMG_GLASSES_ALT,
    IMG_CLIP_ON
];