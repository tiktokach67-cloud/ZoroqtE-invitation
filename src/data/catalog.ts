export type Locale = 'km' | 'en';

export interface Category {
  uuid: string;
  slug: string;
  nameKm: string;
  nameEn: string;
  iconUrl: string;
}

export interface DigitalTemplate {
  uuid: string;
  name: string;
  categorySlug: string;
  isCustom: boolean;
  price: string;
  storefrontRow: 1 | 2 | 3 | null;
  sortOrder: number;
  description: string | null;
  thumbnailUrl: string;
  galleryUrls: string[];
  previewVideoUrl?: string;
}

export interface GiftItem {
  uuid: string;
  slug: string;
  name: string;
  categorySlug: string;
  price: string;
  description: string;
  imageUrl: string;
  galleryUrls: string[];
  isFeatured: boolean;
}

export interface PhysicalType {
  uuid: string;
  slug: 'the-signature-premium' | 'premium' | 'luxury' | 'classic';
  name: string;
}

export interface PhysicalTemplate {
  uuid: string;
  title: string;
  categorySlug: string;
  typeSlug: PhysicalType['slug'];
  price: string;
  description: string;
  imageUrl: string;
  galleryUrls: string[];
}

export const SITE_CONFIG = {
  brandName: 'Zoroqt',
  domainName: 'ZoroqtE-invitation.com',
  contactEmail: 'contact@zoroqte-invitation.com',
  contactPhone: '+85510889888',
  contactPhoneDisplay: '010 889 888',
  telegramUrl: 'https://t.me/zoroqt',
  facebookUrl: 'https://www.facebook.com/zoroqt',
  websiteUrl: 'https://ZoroqtE-invitation.com',
  footerDescription: 'Crafting elegant digital invitations for every unforgettable moment — 100% free to use.',
};

export const CATEGORIES: Category[] = [
  {
    uuid: '01a07b65-1d58-7231-8423-a22380e70ab5',
    slug: 'zoroqt-gift-store',
    nameKm: 'Zoroqt Gift Store',
    nameEn: 'Zoroqt Gift Store',
    iconUrl: 'https://images.bandithcardstore.com/categories/WdKJxX9BulMMvoBzIphAw8BjtCdIdcnpAaOrB4PK.png',
  },
  {
    uuid: '01a1e373-3b0a-7322-8abe-63cc61db7282',
    slug: 'anniversay',
    nameKm: 'កម្មវិធីគម្រប់ខួប',
    nameEn: 'Anniversary',
    iconUrl: 'https://images.bandithcardstore.com/categories/z3NnYFvbDYFGAwTMmQhgTKOnOG5uYQF0H92BQ1rb.png',
  },
  {
    uuid: '01a0128c-21d6-71fa-b06e-d678afd7cef3',
    slug: 'the-wedding-day',
    nameKm: 'ពិធីមង្គលអាពាហ៍ពិពាហ៍',
    nameEn: 'The Wedding Day',
    iconUrl: 'https://images.bandithcardstore.com/categories/ufshnnlyvAhEiTcT0P2OQIjygwrZH74ckNhbxurA.png',
  },
  {
    uuid: '01a0128c-2209-706d-9c1a-7224fe64fb32',
    slug: 'grand-opening',
    nameKm: 'សម្ពោធអាជីវកម្ម',
    nameEn: 'Grand Opening',
    iconUrl: 'https://images.bandithcardstore.com/categories/NlSNupClL2RlmpJlmlG6vNnMDC5hAFJ2wtVROki9.png',
  },
  {
    uuid: '01a0128c-21de-7137-82d2-a73ad7cb74d7',
    slug: 'engagement',
    nameKm: 'ពិធីភ្ជាប់ពាក្យ',
    nameEn: 'Engagement',
    iconUrl: 'https://images.bandithcardstore.com/categories/QpJZsgYAQDupbD83dJ20rsEfBpvvVdBUUL1CwSsI.png',
  },
  {
    uuid: '01a0128c-21e8-73ba-8024-bdeef7849b61',
    slug: 'house-warming-party',
    nameKm: 'ពិធីឡើងគេហដ្ឋានថ្មី',
    nameEn: 'House Warming Party',
    iconUrl: 'https://images.bandithcardstore.com/categories/Z1bS2GKdBVA3mHSctb1JmuzdbNU1XW9qxkgOpOy0.png',
  },
  {
    uuid: '01a0128c-21f0-701b-af42-a633d8c6ba1e',
    slug: 'happy-birthday',
    nameKm: 'ខួបកំណើត',
    nameEn: 'Happy Birthday',
    iconUrl: 'https://images.bandithcardstore.com/categories/Ch7671trgca7JWXCZ1a1jYPTIGXuDvW46auFevg1.png',
  },
  {
    uuid: '01a0128c-21ff-7222-91cd-07fbd9fb53a9',
    slug: 'ceremony',
    nameKm: 'កម្មពិធីបុណ្យ',
    nameEn: 'Ceremony',
    iconUrl: 'https://images.bandithcardstore.com/categories/OPrMpqFPIipCHRu4TWrQiTxgPZuz0BIAAC5qhvP3.png',
  },
];

export const PHYSICAL_TYPES: PhysicalType[] = [
  {
    uuid: '01a0ccdf-ea4e-7212-94a2-a045847e057b',
    slug: 'the-signature-premium',
    name: 'The Signature Premium',
  },
  {
    uuid: '01a07583-4e89-7152-91fb-1563913e1ea8',
    slug: 'premium',
    name: 'Premium',
  },
  {
    uuid: '01a07581-12ba-72ba-bde4-cc6c1ef888c1',
    slug: 'luxury',
    name: 'Luxury',
  },
  {
    uuid: '01a07580-1960-707d-91fc-b19f48077bc1',
    slug: 'classic',
    name: 'Classic',
  },
];

const STD_DESC_A = `Digital E-Invitation ជំនាន់ចុងក្រោយ
ដែលរួមបញ្ចូលគ្នារវាងភាពទាន់សម័យ និង ភាពប្រណិត
- មានប្រព័ន្ធគ្រប់គ្រងបញ្ជីឈ្មោះភ្ញៀវ និងកត់ត្រាចំណងដៃច្បាស់លាស់
- Share Link អញ្ជើញភ្ញៀវ គ្មានការកំណត់ តាម Telegram, Messenger...
- គ្រប់គ្រងចំនួនភ្ញៀវចូលរួម បាន ១០០% (RSVP)
- កាត់បន្ថយការចំណាយខ្ពស់ទៅលើការបោះពុម្ពធៀប
𝐂𝐨𝐧𝐭𝐚𝐜𝐭 𝐮𝐬: 𝟎𝟏𝟎 𝟖𝟖𝟗 𝟖𝟖𝟖`;

const STD_DESC_B = `លើសពីលិខិតអញ្ជើញធម្មតា!
Digital E-Invitation ជំនាន់ចុងក្រោយ ដែលរួមបញ្ចូលគ្នារវាងភាពទាន់សម័យ និង ភាពប្រណិត
- មានប្រព័ន្ធគ្រប់គ្រងបញ្ជីឈ្មោះភ្ញៀវ និងកត់ត្រាចំណងដៃច្បាស់លាស់
- Share Link អញ្ជើញភ្ញៀវ គ្មានការកំណត់ តាម Telegram, Messenger...
- គ្រប់គ្រងចំនួនភ្ញៀវចូលរួម បាន ១០០% (RSVP)
- កាត់បន្ថយការចំណាយខ្ពស់ទៅលើការបោះពុម្ពធៀប
𝐂𝐨𝐧𝐭𝐚𝐜𝐭 𝐮𝐬: 𝟎𝟏𝟎 𝟖𝟖𝟗 𝟖𝟖𝟖`;

const DEFAULT_GALLERY = [
  'https://images.bandithcardstore.com/templates/gallery/J4aXZIwUYbWEUrJUUUah9JCFCG0zWaI2SktkraRb.webp',
  'https://images.bandithcardstore.com/templates/gallery/9K1od9myPpZ3ZfVWjXDCMmIH3LztmqEyvJfCCAZ9.webp',
  'https://images.bandithcardstore.com/templates/gallery/X5Ff9x47TLJA1GXHLkpCUsnJB6T7EwSHCxUzaNGw.webp',
  'https://images.bandithcardstore.com/templates/gallery/ItwglG1vxaqthPkXBhjbbo8yG9M4mqSkLQsbggqr.webp',
];

const DEFAULT_VIDEO =
  'https://images.bandithcardstore.com/templates/videos/GI5bHKxHK6CA1Vp1yY9BZ0A0i4lhrjwSonBHwteR.mp4';

export const DIGITAL_TEMPLATES: DigitalTemplate[] = [
  // Row 1: PHKA Series (6)
  {
    uuid: '01a1b0d4-e8ca-7021-b297-d0f07e380247',
    name: 'PHKA_Blossom',
    categorySlug: 'the-wedding-day',
    isCustom: false,
    price: '0.00',
    storefrontRow: 1,
    sortOrder: 1,
    description: STD_DESC_A,
    thumbnailUrl: 'https://images.bandithcardstore.com/templates/9qId5GzVdGbWm9WTxKdtKnib4Bmo1oALWaYIQb3F.png',
    galleryUrls: DEFAULT_GALLERY,
    previewVideoUrl: DEFAULT_VIDEO,
  },
  {
    uuid: '01a1bba2-1b69-7234-842a-f88761ddccb6',
    name: 'PHKA_Daisy',
    categorySlug: 'the-wedding-day',
    isCustom: false,
    price: '0.00',
    storefrontRow: 1,
    sortOrder: 2,
    description: STD_DESC_A,
    thumbnailUrl: 'https://images.bandithcardstore.com/templates/OFU6qtn6kYVYK61tNsOtbjom7ChqSOGMuGcVU3S7.png',
    galleryUrls: DEFAULT_GALLERY,
    previewVideoUrl: DEFAULT_VIDEO,
  },
  {
    uuid: '01a1bbb3-699b-709a-bd46-9dcb6fc3eca7',
    name: 'PHKA_Rose',
    categorySlug: 'engagement',
    isCustom: false,
    price: '0.00',
    storefrontRow: 1,
    sortOrder: 3,
    description: STD_DESC_A,
    thumbnailUrl: 'https://images.bandithcardstore.com/templates/TIv98OvkVDoQut227p8D4TMeVtE1VekwqBsw96fS.png',
    galleryUrls: DEFAULT_GALLERY,
    previewVideoUrl: DEFAULT_VIDEO,
  },
  {
    uuid: '01a1d069-4019-73a3-9abe-dce626ea095b',
    name: 'PHKA_Violet',
    categorySlug: 'the-wedding-day',
    isCustom: false,
    price: '0.00',
    storefrontRow: 1,
    sortOrder: 4,
    description: null,
    thumbnailUrl: 'https://images.bandithcardstore.com/templates/vjCExZw3LDIaL8ow3AGSJrLmymE53iuRomGj6EuZ.png',
    galleryUrls: DEFAULT_GALLERY,
    previewVideoUrl: DEFAULT_VIDEO,
  },
  {
    uuid: '01a1d06b-952c-71fb-a4d7-7cb6785189b9',
    name: 'PHKA_Bloom_Luxe',
    categorySlug: 'the-wedding-day',
    isCustom: false,
    price: '0.00',
    storefrontRow: 1,
    sortOrder: 5,
    description: STD_DESC_B,
    thumbnailUrl: 'https://images.bandithcardstore.com/templates/HPTBGz7GVhWDZBFrXnaQt0TXsY5INvaQj2Jekdfl.png',
    galleryUrls: DEFAULT_GALLERY,
    previewVideoUrl: DEFAULT_VIDEO,
  },
  {
    uuid: '01a1d06d-2edf-735d-bec6-52f3bb7bec1e',
    name: 'PHKA_Magnolia',
    categorySlug: 'the-wedding-day',
    isCustom: false,
    price: '0.00',
    storefrontRow: 1,
    sortOrder: 6,
    description: null,
    thumbnailUrl: 'https://images.bandithcardstore.com/templates/AWiCwULVa9epaH22D3cPt1O9WRwhVnjU5KkCFVuI.png',
    galleryUrls: DEFAULT_GALLERY,
    previewVideoUrl: DEFAULT_VIDEO,
  },

  // Row 2: BORAN Series (6)
  {
    uuid: '01a06755-f425-72c1-bebf-635df9b4038e',
    name: 'BORAN_Angkor',
    categorySlug: 'the-wedding-day',
    isCustom: false,
    price: '0.00',
    storefrontRow: 2,
    sortOrder: 1,
    description: STD_DESC_B,
    thumbnailUrl: 'https://images.bandithcardstore.com/templates/dlt0AlqswKoHgpeSNOvoFK63nC1iyhmdBm0zLHZA.jpg',
    galleryUrls: DEFAULT_GALLERY,
    previewVideoUrl: DEFAULT_VIDEO,
  },
  {
    uuid: '01a0128c-222f-718f-9fde-614776b8ba8a',
    name: 'BORAN_Pkachan',
    categorySlug: 'the-wedding-day',
    isCustom: false,
    price: '0.00',
    storefrontRow: 2,
    sortOrder: 2,
    description: STD_DESC_B,
    thumbnailUrl: 'https://images.bandithcardstore.com/templates/7Cf7io9YjVj52SZaNmN4XZMgyT3ERUMR2fSBQmy2.jpg',
    galleryUrls: DEFAULT_GALLERY,
    previewVideoUrl: DEFAULT_VIDEO,
  },
  {
    uuid: '01a0128c-2221-71ca-963a-91b85b13fecf',
    name: 'BORAN_Khemara',
    categorySlug: 'the-wedding-day',
    isCustom: false,
    price: '0.00',
    storefrontRow: 2,
    sortOrder: 3,
    description: STD_DESC_B,
    thumbnailUrl: 'https://images.bandithcardstore.com/templates/Fu51yaIeJDxJxvtOxoSgUZc320SZXa9QNRn6eKHZ.png',
    galleryUrls: DEFAULT_GALLERY,
    previewVideoUrl: DEFAULT_VIDEO,
  },
  {
    uuid: '01a08ead-7922-73ba-afbf-530548a9ff53',
    name: 'BORAN_Chantrea',
    categorySlug: 'the-wedding-day',
    isCustom: false,
    price: '0.00',
    storefrontRow: 2,
    sortOrder: 4,
    description: STD_DESC_B,
    thumbnailUrl: 'https://images.bandithcardstore.com/templates/AineY7lGNZmUOSHK5oLGzQnIGs7mDXBq6LaEKCDF.png',
    galleryUrls: DEFAULT_GALLERY,
    previewVideoUrl: DEFAULT_VIDEO,
  },
  {
    uuid: '01a129bf-533c-73b7-bdb7-2806ba0dfe7c',
    name: 'BORAN_Khmer',
    categorySlug: 'the-wedding-day',
    isCustom: false,
    price: '0.00',
    storefrontRow: 2,
    sortOrder: 5,
    description: STD_DESC_B,
    thumbnailUrl: 'https://images.bandithcardstore.com/templates/ftJgAuxpBKkYgbSEO3E5PBwwww43zkFzMTKBVEro.jpg',
    galleryUrls: DEFAULT_GALLERY,
    previewVideoUrl: DEFAULT_VIDEO,
  },
  {
    uuid: '01a11490-50fe-725b-9f93-1d74b568e11e',
    name: 'BORAN_Apsara',
    categorySlug: 'the-wedding-day',
    isCustom: false,
    price: '0.00',
    storefrontRow: 2,
    sortOrder: 6,
    description: STD_DESC_B,
    thumbnailUrl: 'https://images.bandithcardstore.com/templates/QljZEkv9Nuuprg4uWfyNdU0GCLQZhCJL9Lqe5TuK.jpg',
    galleryUrls: DEFAULT_GALLERY,
    previewVideoUrl: DEFAULT_VIDEO,
  },

  // Row 3: ROYAL Series (4)
  {
    uuid: '01a0cc44-2dfc-73cf-b18d-b3d7b54c0299',
    name: 'ROYAL_Imperial',
    categorySlug: 'the-wedding-day',
    isCustom: false,
    price: '0.00',
    storefrontRow: 3,
    sortOrder: 1,
    description: STD_DESC_B,
    thumbnailUrl: 'https://images.bandithcardstore.com/templates/LZkIKZ1ntWONpmHG6Hl03puLeBeG6BF38lzvyouw.jpg',
    galleryUrls: DEFAULT_GALLERY,
    previewVideoUrl: DEFAULT_VIDEO,
  },
  {
    uuid: '01a0cc2e-63f8-726d-9dd3-5d5c1e1498ba',
    name: 'ROYAL_Crown',
    categorySlug: 'the-wedding-day',
    isCustom: false,
    price: '0.00',
    storefrontRow: 3,
    sortOrder: 2,
    description: STD_DESC_B,
    thumbnailUrl: 'https://images.bandithcardstore.com/templates/k4kHe9uzOHpFMiYFY5cHtj1o1TcdOsfSiwKYl98x.jpg',
    galleryUrls: DEFAULT_GALLERY,
    previewVideoUrl: DEFAULT_VIDEO,
  },
  {
    uuid: '01a0cc3d-b04c-7245-9357-e68e0cf55812',
    name: 'ROYAL_Majesty',
    categorySlug: 'the-wedding-day',
    isCustom: false,
    price: '0.00',
    storefrontRow: 3,
    sortOrder: 3,
    description: STD_DESC_B,
    thumbnailUrl: 'https://images.bandithcardstore.com/templates/2lFalakSwQppVhF0nz8EcuuVQv89kBqeGrOdtXrY.jpg',
    galleryUrls: DEFAULT_GALLERY,
    previewVideoUrl: DEFAULT_VIDEO,
  },
  {
    uuid: '01a22a56-8b0d-7266-8c5f-9f540a55af0b',
    name: 'ROYAL_LEGAL',
    categorySlug: 'engagement',
    isCustom: false,
    price: '0.00',
    storefrontRow: 3,
    sortOrder: 4,
    description: STD_DESC_B,
    thumbnailUrl: 'https://images.bandithcardstore.com/templates/ESaFzDoxLnvpfXB6GbPmnhZytUszRINVKQpOFGNX.png',
    galleryUrls: DEFAULT_GALLERY,
    previewVideoUrl: DEFAULT_VIDEO,
  },

  // Signature Custom Series (6)
  {
    uuid: '01a13dfa-14a1-705d-93ae-d0b3894fdbb2',
    name: 'Signature Custom_ដ.ធ',
    categorySlug: 'the-wedding-day',
    isCustom: true,
    price: '0.00',
    storefrontRow: null,
    sortOrder: 1,
    description: STD_DESC_B,
    thumbnailUrl: 'https://images.bandithcardstore.com/templates/6mfPXqe26h5dQMHguNDPGo9GtERJngaJaSUaVxeS.png',
    galleryUrls: DEFAULT_GALLERY,
  },
  {
    uuid: '01a1ed76-7f49-73ce-ac3e-c6d36f59fafc',
    name: 'Signature Custom_រ.ស',
    categorySlug: 'the-wedding-day',
    isCustom: true,
    price: '0.00',
    storefrontRow: null,
    sortOrder: 2,
    description: STD_DESC_B,
    thumbnailUrl: 'https://images.bandithcardstore.com/templates/FvZd0bPD32u5gn7IXG7r0hhPGtKyRLI1yMpLLL51.png',
    galleryUrls: DEFAULT_GALLERY,
  },
  {
    uuid: '01a17afd-ff7b-7155-9976-b1562878c1ee',
    name: 'The signature_Housewarming V_M',
    categorySlug: 'house-warming-party',
    isCustom: true,
    price: '0.00',
    storefrontRow: null,
    sortOrder: 3,
    description: STD_DESC_B,
    thumbnailUrl: 'https://images.bandithcardstore.com/templates/9NYnmWsvgzFvpD4LxV1IzK8MVxy6xjugOFO7k8T1.jpg',
    galleryUrls: DEFAULT_GALLERY,
  },
  {
    uuid: '01a14e07-0b5f-73f0-ad19-29fe1a943161',
    name: 'Signature Custom_ទ.ន',
    categorySlug: 'the-wedding-day',
    isCustom: true,
    price: '0.00',
    storefrontRow: null,
    sortOrder: 4,
    description: STD_DESC_B,
    thumbnailUrl: 'https://images.bandithcardstore.com/templates/NAXM3isiiAeBy6x1gde0QjIUspc8YZqZkSyJQ7DJ.png',
    galleryUrls: DEFAULT_GALLERY,
  },
  {
    uuid: '01a109c1-a94e-735a-8c8f-5c489ef9d871',
    name: 'Signature Custom_ស.ស',
    categorySlug: 'the-wedding-day',
    isCustom: true,
    price: '0.00',
    storefrontRow: null,
    sortOrder: 5,
    description: STD_DESC_B,
    thumbnailUrl: 'https://images.bandithcardstore.com/templates/dMli7sHiKPPCbmqFHiOewyTo95Qo0qIgBlGcqtxc.png',
    galleryUrls: DEFAULT_GALLERY,
  },
  {
    uuid: '01a0cc3a-43d8-72c6-92e0-cf2e87731e49',
    name: 'Signature Custom_ណ.ហ',
    categorySlug: 'the-wedding-day',
    isCustom: true,
    price: '0.00',
    storefrontRow: null,
    sortOrder: 6,
    description: `Signature Custom_ណ.ហ\n${STD_DESC_B}`,
    thumbnailUrl: 'https://images.bandithcardstore.com/templates/kbLHIi334kJPJT6wQjs9qWeuTtpOWNkauwFodxYY.png',
    galleryUrls: DEFAULT_GALLERY,
  },
];

export const GIFTS: GiftItem[] = [
  {
    uuid: '01a239da-a679-7201-b9dd-fa835fe3f07e',
    slug: 'gift-yhifgbxc',
    name: 'ប្រអប់កាដូដៃយួរ ប្រណិត',
    categorySlug: 'zoroqt-gift-store',
    price: '0.00',
    description: 'A thoughtful gift selected for celebrations, milestones, and meaningful moments.',
    imageUrl: 'https://images.bandithcardstore.com/gifts/MrX4gutseZ7RmcEt3uH5NXFXE0PEVvK4cBjbmCcr.jpg',
    galleryUrls: [
      'https://images.bandithcardstore.com/gifts/MrX4gutseZ7RmcEt3uH5NXFXE0PEVvK4cBjbmCcr.jpg',
      'https://images.bandithcardstore.com/gifts/g8FlQskG4BMKK6VT4baS3bXmOhunArSKVZGP5DXh.jpg',
    ],
    isFeatured: true,
  },
  {
    uuid: '01a239da-309a-73df-8c06-520851ca34e0',
    slug: 'gift-yphx5lvf',
    name: 'ប្រអប់កាដូដៃយួរ ប្រណិត',
    categorySlug: 'zoroqt-gift-store',
    price: '0.00',
    description: 'A thoughtful gift selected for celebrations, milestones, and meaningful moments.',
    imageUrl: 'https://images.bandithcardstore.com/gifts/g8FlQskG4BMKK6VT4baS3bXmOhunArSKVZGP5DXh.jpg',
    galleryUrls: [
      'https://images.bandithcardstore.com/gifts/g8FlQskG4BMKK6VT4baS3bXmOhunArSKVZGP5DXh.jpg',
      'https://images.bandithcardstore.com/gifts/MrX4gutseZ7RmcEt3uH5NXFXE0PEVvK4cBjbmCcr.jpg',
    ],
    isFeatured: true,
  },
  {
    uuid: '01a239d9-d69e-7008-9525-465dedab48b4',
    slug: 'gift-f0im8vom',
    name: 'ប្រអប់ដៃយួរ(ហែជំនូនពេលព្រឹក)',
    categorySlug: 'zoroqt-gift-store',
    price: '0.00',
    description: 'ប្រអប់ដៃយួរប្រណិតសម្រាប់ពិធីហែជំនូនពេលព្រឹក រចនាដោយផ្ចិតផ្ចង់ និងទាន់សម័យ។',
    imageUrl: 'https://images.bandithcardstore.com/gifts/WGvugzdMn9DHpNOhMRuK46f1bPZ3RYcRyCJpeEf4.jpg',
    galleryUrls: [
      'https://images.bandithcardstore.com/gifts/WGvugzdMn9DHpNOhMRuK46f1bPZ3RYcRyCJpeEf4.jpg',
      'https://images.bandithcardstore.com/gifts/O4EDlv91PeOrqrUCT1KzxttyetmETVaCkBsYX37X.jpg',
    ],
    isFeatured: true,
  },
  {
    uuid: '01a239d8-f69f-7125-891e-52578cdd8f7d',
    slug: 'gift-wot5bgah',
    name: 'ប្រអប់ដៃយួរ(ហែជំនូនពេលព្រឹក)',
    categorySlug: 'zoroqt-gift-store',
    price: '0.00',
    description: 'ប្រអប់ដៃយួរប្រណិតសម្រាប់ពិធីហែជំនូនពេលព្រឹក រចនាដោយផ្ចិតផ្ចង់ និងទាន់សម័យ។',
    imageUrl: 'https://images.bandithcardstore.com/gifts/O4EDlv91PeOrqrUCT1KzxttyetmETVaCkBsYX37X.jpg',
    galleryUrls: [
      'https://images.bandithcardstore.com/gifts/O4EDlv91PeOrqrUCT1KzxttyetmETVaCkBsYX37X.jpg',
      'https://images.bandithcardstore.com/gifts/WGvugzdMn9DHpNOhMRuK46f1bPZ3RYcRyCJpeEf4.jpg',
    ],
    isFeatured: true,
  },
  {
    uuid: '01a03cf6-53a8-73cd-ba73-1321ced71562',
    slug: 'gift-b6hkezi7',
    name: 'Zoroqt ហាងលក់កាដូអាពាហ៍ពិពាហ៍ប្រណិត',
    categorySlug: 'zoroqt-gift-store',
    price: '0.00',
    description: 'A thoughtful gift selected for celebrations, milestones, and meaningful moments.',
    imageUrl: 'https://images.bandithcardstore.com/gifts/LTFTJlNgxEZHqQEoBvfmgwJbVCxghQ5ixVEdJeFo.jpg',
    galleryUrls: [
      'https://images.bandithcardstore.com/gifts/LTFTJlNgxEZHqQEoBvfmgwJbVCxghQ5ixVEdJeFo.jpg',
      'https://images.bandithcardstore.com/gifts/GibPEzrvtO4CwsesLIM8AuNMSyGam4d9L1DMl1RY.jpg',
      'https://images.bandithcardstore.com/gifts/MrX4gutseZ7RmcEt3uH5NXFXE0PEVvK4cBjbmCcr.jpg',
    ],
    isFeatured: true,
  },
  {
    uuid: '01a0b2f0-d08a-7234-a29d-d2b0cadc03e7',
    slug: 'gift-fxf2alxj',
    name: 'ប្រអប់ដាក់ក្រូច (ហែជំនូនព្រឹក)',
    categorySlug: 'zoroqt-gift-store',
    price: '0.00',
    description: 'ប្រអប់ដាក់ក្រូចប្រណិតសម្រាប់ពិធីហែជំនូនព្រឹក ជាមួយសាច់ក្រណាត់ និងក្បាច់ប្រណិត។',
    imageUrl: 'https://images.bandithcardstore.com/gifts/GibPEzrvtO4CwsesLIM8AuNMSyGam4d9L1DMl1RY.jpg',
    galleryUrls: [
      'https://images.bandithcardstore.com/gifts/GibPEzrvtO4CwsesLIM8AuNMSyGam4d9L1DMl1RY.jpg',
      'https://images.bandithcardstore.com/gifts/WGvugzdMn9DHpNOhMRuK46f1bPZ3RYcRyCJpeEf4.jpg',
    ],
    isFeatured: true,
  },
  // Additional catalog items on /gift-store (matching the 14 items on original /gift-store)
  {
    uuid: '01a239da-extra-07',
    slug: 'gift-extra-07',
    name: 'ប្រអប់កាដូដៃយួរ ប្រណិត (មាស)',
    categorySlug: 'zoroqt-gift-store',
    price: '0.00',
    description: 'A thoughtful gift selected for celebrations, milestones, and meaningful moments.',
    imageUrl: 'https://images.bandithcardstore.com/gifts/MrX4gutseZ7RmcEt3uH5NXFXE0PEVvK4cBjbmCcr.jpg',
    galleryUrls: ['https://images.bandithcardstore.com/gifts/MrX4gutseZ7RmcEt3uH5NXFXE0PEVvK4cBjbmCcr.jpg'],
    isFeatured: false,
  },
  {
    uuid: '01a239da-extra-08',
    slug: 'gift-extra-08',
    name: 'ប្រអប់ដាក់ក្រូច (ហែជំនូនព្រឹក)',
    categorySlug: 'engagement',
    price: '0.00',
    description: 'A thoughtful gift selected for celebrations, milestones, and meaningful moments.',
    imageUrl: 'https://images.bandithcardstore.com/gifts/GibPEzrvtO4CwsesLIM8AuNMSyGam4d9L1DMl1RY.jpg',
    galleryUrls: ['https://images.bandithcardstore.com/gifts/GibPEzrvtO4CwsesLIM8AuNMSyGam4d9L1DMl1RY.jpg'],
    isFeatured: false,
  },
  {
    uuid: '01a239da-extra-09',
    slug: 'gift-extra-09',
    name: 'ប្រអប់ដាក់វត្ថុអនុស្សាវរីយ៍ (អ្នកកំដរ)',
    categorySlug: 'the-wedding-day',
    price: '0.00',
    description: 'ប្រអប់វត្ថុអនុស្សាវរីយ៍ពិសេសសម្រាប់ជូនអ្នកកំដរ និងភ្ញៀវកិត្តិយស។',
    imageUrl: 'https://images.bandithcardstore.com/gifts/g8FlQskG4BMKK6VT4baS3bXmOhunArSKVZGP5DXh.jpg',
    galleryUrls: ['https://images.bandithcardstore.com/gifts/g8FlQskG4BMKK6VT4baS3bXmOhunArSKVZGP5DXh.jpg'],
    isFeatured: false,
  },
  {
    uuid: '01a239da-extra-10',
    slug: 'gift-extra-10',
    name: 'ប្រអប់កាដូថ្លា ប្រណិត',
    categorySlug: 'zoroqt-gift-store',
    price: '0.00',
    description: 'ប្រអប់កាដូថ្លាបែបទំនើប សាកសមសម្រាប់គ្រប់កម្មវិធីមង្គល។',
    imageUrl: 'https://images.bandithcardstore.com/gifts/O4EDlv91PeOrqrUCT1KzxttyetmETVaCkBsYX37X.jpg',
    galleryUrls: ['https://images.bandithcardstore.com/gifts/O4EDlv91PeOrqrUCT1KzxttyetmETVaCkBsYX37X.jpg'],
    isFeatured: false,
  },
  {
    uuid: '01a239da-extra-11',
    slug: 'gift-extra-11',
    name: 'ប្រអប់កាដូដៃយួរ ប្រណិត',
    categorySlug: 'the-wedding-day',
    price: '0.00',
    description: 'A thoughtful gift selected for celebrations, milestones, and meaningful moments.',
    imageUrl: 'https://images.bandithcardstore.com/gifts/WGvugzdMn9DHpNOhMRuK46f1bPZ3RYcRyCJpeEf4.jpg',
    galleryUrls: ['https://images.bandithcardstore.com/gifts/WGvugzdMn9DHpNOhMRuK46f1bPZ3RYcRyCJpeEf4.jpg'],
    isFeatured: false,
  },
  {
    uuid: '01a239da-extra-12',
    slug: 'gift-extra-12',
    name: 'ប្រអប់ដៃយួរ(ហែជំនូនពេលព្រឹក)',
    categorySlug: 'engagement',
    price: '0.00',
    description: 'A thoughtful gift selected for celebrations, milestones, and meaningful moments.',
    imageUrl: 'https://images.bandithcardstore.com/gifts/LTFTJlNgxEZHqQEoBvfmgwJbVCxghQ5ixVEdJeFo.jpg',
    galleryUrls: ['https://images.bandithcardstore.com/gifts/LTFTJlNgxEZHqQEoBvfmgwJbVCxghQ5ixVEdJeFo.jpg'],
    isFeatured: false,
  },
];

const SIGNATURE_PHYS_DESC = `ប្រភេទលិខិតអញ្ជើញ 𝑻𝒉𝒆 𝑺𝒊𝒈𝒏𝒂𝒕𝒖𝒓𝒆 𝑷𝒓𝒆𝒎𝒊𝒖𝒎
ម៉ូតធៀប ឌីហ្សាញ និង បោះពុម្ព ផ្ទាល់របស់ហាងយើងខ្ញុំ
ប្រើប្រាស់ 𝑷𝒓𝒆𝒔𝒕𝒊𝒈𝒆 𝑴𝒂𝒕𝒆𝒓𝒊𝒂𝒍 មានគុណភាពខ្ពស់
-សាច់ក្រដាសមានច្រើនម៉ូត
-ពុម្ពអក្សរ រូបសញ្ញា ᴍᴏɴᴏɢʀᴀᴍ
-ក្បាច់ឌីហ្សាញផ្សេងៗតាមតម្រូវការជាក់ស្តែង (ᴄᴜꜱᴛᴏᴍ ᴍᴀᴅᴇ)
𝐂𝐨𝐧𝐭𝐚𝐜𝐭 𝐮𝐬: 𝟎𝟏𝟎 𝟖𝟖𝟗 𝟖𝟖𝟖`;

const PREMIUM_PHYS_DESC = `𝑷𝒓𝒆𝒎𝒊𝒖𝒎 𝑰𝒏𝒗𝒊𝒕𝒂𝒕𝒊𝒐𝒏 𝒄𝒂𝒓𝒅
ម៉ូតធៀបPremium ឌីហ្សាញផ្ទាល់របស់ហាងយើងខ្ញុំ
អតិថិជនអាចធ្វើការជ្រើសរើសតាមតម្រូវការ
ប្រើប្រាស់ Material ផ្សេងៗមានគុណភាពខ្ពស់ប្រចាំហាងយើងខ្ញុំផ្ទាល់
-សាច់ក្រដាសមានច្រើនម៉ូត
-ទឹកមាសអុកអក្សរផុសមានច្រើនពណ៌🟧🟦
-ពុម្ពអក្សរ រូបសញ្ញា ᴍᴏɴᴏɢʀᴀᴍ
-ក្បាច់ឌីហ្សាញផ្សេងៗតាមតម្រូវការជាក់ស្តែង (ᴄᴜꜱᴛᴏᴍ ᴍᴀᴅᴇ)
𝐂𝐨𝐧𝐭𝐚𝐜𝐭 𝐮𝐬: 𝟎𝟏𝟎 𝟖𝟖𝟗 𝟖𝟖𝟖`;

export const PHYSICAL_TEMPLATES: PhysicalTemplate[] = [
  // The Signature Premium (4)
  {
    uuid: '01a0cce1-fe4d-722f-9f4e-8baf215e03ad',
    title: '𝑻𝒉𝒆 𝑺𝒊𝒈𝒏𝒂𝒕𝒖𝒓𝒆 𝑷𝒓𝒆𝒎𝒊𝒖𝒎',
    categorySlug: 'the-wedding-day',
    typeSlug: 'the-signature-premium',
    price: '0.00',
    description: SIGNATURE_PHYS_DESC,
    imageUrl: 'https://images.bandithcardstore.com/physical-templates/5PKpRTwJdI80M0A7mIQ2LOlkKrZg8ftTMCNyYw3L.jpg',
    galleryUrls: [
      'https://images.bandithcardstore.com/physical-templates/5PKpRTwJdI80M0A7mIQ2LOlkKrZg8ftTMCNyYw3L.jpg',
      'https://images.bandithcardstore.com/physical-templates/z0ltcdTXPqxsGH2PvqBLyF4UVMaRCKkUWqGisd2d.jpg',
      'https://images.bandithcardstore.com/physical-templates/StcUX54mfftmwOqQsgesAEhdoVfxFQ4pwcDtQULH.jpg',
    ],
  },
  {
    uuid: '01a0cce6-ba0a-72e8-b397-a6d71dcf0855',
    title: '𝑻𝒉𝒆 𝑺𝒊𝒈𝒏𝒂𝒕𝒖𝒓𝒆 𝑷𝒓𝒆𝒎𝒊𝒖𝒎',
    categorySlug: 'the-wedding-day',
    typeSlug: 'the-signature-premium',
    price: '0.00',
    description: SIGNATURE_PHYS_DESC,
    imageUrl: 'https://images.bandithcardstore.com/physical-templates/z0ltcdTXPqxsGH2PvqBLyF4UVMaRCKkUWqGisd2d.jpg',
    galleryUrls: [
      'https://images.bandithcardstore.com/physical-templates/z0ltcdTXPqxsGH2PvqBLyF4UVMaRCKkUWqGisd2d.jpg',
      'https://images.bandithcardstore.com/physical-templates/5PKpRTwJdI80M0A7mIQ2LOlkKrZg8ftTMCNyYw3L.jpg',
    ],
  },
  {
    uuid: '01a0cce7-3192-72fb-bd9e-c2ad0c4fd2bd',
    title: '𝑻𝒉𝒆 𝑺𝒊𝒈𝒏𝒂𝒕𝒖𝒓𝒆 𝑷𝒓𝒆𝒎𝒊𝒖𝒎',
    categorySlug: 'the-wedding-day',
    typeSlug: 'the-signature-premium',
    price: '0.00',
    description: SIGNATURE_PHYS_DESC,
    imageUrl: 'https://images.bandithcardstore.com/physical-templates/StcUX54mfftmwOqQsgesAEhdoVfxFQ4pwcDtQULH.jpg',
    galleryUrls: [
      'https://images.bandithcardstore.com/physical-templates/StcUX54mfftmwOqQsgesAEhdoVfxFQ4pwcDtQULH.jpg',
      'https://images.bandithcardstore.com/physical-templates/25FUlju35o8YXJThEAE0fDjdpuwq6VWwaGqoX4TY.jpg',
    ],
  },
  {
    uuid: '01a0cce7-a5d9-7194-8825-42dd35e48ec1',
    title: '𝑻𝒉𝒆 𝑺𝒊𝒈𝒏𝒂𝒕𝒖𝒓𝒆 𝑷𝒓𝒆𝒎𝒊𝒖𝒎',
    categorySlug: 'the-wedding-day',
    typeSlug: 'the-signature-premium',
    price: '0.00',
    description: SIGNATURE_PHYS_DESC,
    imageUrl: 'https://images.bandithcardstore.com/physical-templates/25FUlju35o8YXJThEAE0fDjdpuwq6VWwaGqoX4TY.jpg',
    galleryUrls: [
      'https://images.bandithcardstore.com/physical-templates/25FUlju35o8YXJThEAE0fDjdpuwq6VWwaGqoX4TY.jpg',
    ],
  },

  // Premium (7)
  {
    uuid: '01a239e0-c9f4-70c1-83ad-9248ce57c740',
    title: 'ប្រភេទធៀបកាតុងរឹង (ខ្នាតធំ)',
    categorySlug: 'the-wedding-day',
    typeSlug: 'premium',
    price: '0.00',
    description: PREMIUM_PHYS_DESC,
    imageUrl: 'https://images.bandithcardstore.com/physical-templates/bIXZfllmA7SB6J8iEdf93a45y7XOB6RvGrJo2y0L.jpg',
    galleryUrls: [
      'https://images.bandithcardstore.com/physical-templates/bIXZfllmA7SB6J8iEdf93a45y7XOB6RvGrJo2y0L.jpg',
      'https://images.bandithcardstore.com/physical-templates/vVXHsEKsMyJEaSWpLX2TphdpCD3h1fyPP4vqlbCh.jpg',
    ],
  },
  {
    uuid: '01a0128c-2245-731a-992d-88162255ac91',
    title: 'ប្រភេទកាតុងរឹង',
    categorySlug: 'the-wedding-day',
    typeSlug: 'premium',
    price: '0.00',
    description: PREMIUM_PHYS_DESC,
    imageUrl: 'https://images.bandithcardstore.com/physical-templates/vVXHsEKsMyJEaSWpLX2TphdpCD3h1fyPP4vqlbCh.jpg',
    galleryUrls: [
      'https://images.bandithcardstore.com/physical-templates/vVXHsEKsMyJEaSWpLX2TphdpCD3h1fyPP4vqlbCh.jpg',
    ],
  },
  {
    uuid: '01a06505-3dbf-711f-ade8-2b50ab318786',
    title: 'ប្រភេទធៀបកាតុង',
    categorySlug: 'the-wedding-day',
    typeSlug: 'premium',
    price: '0.00',
    description: `${PREMIUM_PHYS_DESC}\n𝐋𝐨𝐜𝐚𝐭𝐢𝐨𝐧: 𝐏𝐡𝐧𝐨𝐦 𝐏𝐞𝐧𝐡`,
    imageUrl: 'https://images.bandithcardstore.com/physical-templates/GHblCedjhVZIslLyIniy3CB58NZFsSonNRCnNkum.jpg',
    galleryUrls: [
      'https://images.bandithcardstore.com/physical-templates/GHblCedjhVZIslLyIniy3CB58NZFsSonNRCnNkum.jpg',
    ],
  },
  {
    uuid: '01a06b52-e7bf-71e6-91b9-085817fda8d3',
    title: 'ធៀបឡើងគេហដ្ឋានថ្មី',
    categorySlug: 'house-warming-party',
    typeSlug: 'premium',
    price: '0.00',
    description: PREMIUM_PHYS_DESC,
    imageUrl: 'https://images.bandithcardstore.com/physical-templates/2PePZHrYWPz7fSnq9Mriueg74cIf0nc7SiGf6N46.jpg',
    galleryUrls: [
      'https://images.bandithcardstore.com/physical-templates/2PePZHrYWPz7fSnq9Mriueg74cIf0nc7SiGf6N46.jpg',
    ],
  },
  {
    uuid: '01a0b275-4642-727c-9d8b-9ff3412c78b3',
    title: 'ប្រភេទកាតុងរឹង',
    categorySlug: 'the-wedding-day',
    typeSlug: 'premium',
    price: '0.00',
    description: PREMIUM_PHYS_DESC,
    imageUrl: 'https://images.bandithcardstore.com/physical-templates/7KLWMnJO8n7ppxckjQMa06smJv74jMzjaROkP7qw.jpg',
    galleryUrls: [
      'https://images.bandithcardstore.com/physical-templates/7KLWMnJO8n7ppxckjQMa06smJv74jMzjaROkP7qw.jpg',
    ],
  },
  {
    uuid: '01a0ccef-cd08-730b-9cbd-b5c25417c7ee',
    title: 'ប្រភេទកាតុងរឹង',
    categorySlug: 'the-wedding-day',
    typeSlug: 'premium',
    price: '0.00',
    description: PREMIUM_PHYS_DESC,
    imageUrl: 'https://images.bandithcardstore.com/physical-templates/OXeNEvIReq2dNLwjFBvOLvS8bEJrJ5EkJCKfGlUn.jpg',
    galleryUrls: [
      'https://images.bandithcardstore.com/physical-templates/OXeNEvIReq2dNLwjFBvOLvS8bEJrJ5EkJCKfGlUn.jpg',
    ],
  },
  {
    uuid: '01a0ccfc-671a-709f-917d-7262afac6abf',
    title: 'ប្រភេទធៀបកាតុងរឹង',
    categorySlug: 'the-wedding-day',
    typeSlug: 'premium',
    price: '0.00',
    description: PREMIUM_PHYS_DESC,
    imageUrl: 'https://images.bandithcardstore.com/physical-templates/Fqf66Nwlnsj18TgEKDTJoQEmfXogvNRll4v3ccsL.jpg',
    galleryUrls: [
      'https://images.bandithcardstore.com/physical-templates/Fqf66Nwlnsj18TgEKDTJoQEmfXogvNRll4v3ccsL.jpg',
    ],
  },

  // Luxury (2)
  {
    uuid: '01a0ccf0-e19f-7234-9f13-0963a762d01e',
    title: 'ម៉ូតធៀប Luxury',
    categorySlug: 'the-wedding-day',
    typeSlug: 'luxury',
    price: '0.00',
    description: `ម៉ូតធៀប Luxury ឌីហ្សាញផ្ទាល់របស់ហាងយើងខ្ញុំ\nអតិថិជនអាចធ្វើការជ្រើសរើសតាមតម្រូវការ\nប្រើប្រាស់ Material ផ្សេងៗមានគុណភាពខ្ពស់ប្រចាំហាងយើងខ្ញុំផ្ទាល់\n-សាច់ក្រដាសមានច្រើនម៉ូត\n-ទឹកមាសអុកអក្សរផុសមានច្រើនពណ៌🟧🟦\n-ពុម្ពអក្សរ រូបសញ្ញា ᴍᴏɴᴏɢʀᴀᴍ\n-ក្បាច់ឌីហ្សាញផ្សេងៗតាមតម្រូវការជាក់ស្តែង (ᴄᴜꜱᴛᴏᴍ ᴍᴀᴅᴇ)\n𝐂𝐨𝐧𝐭𝐚𝐜𝐭 𝐮𝐬: 𝟎𝟏𝟎 𝟖𝟖𝟗 𝟖𝟖𝟖`,
    imageUrl: 'https://images.bandithcardstore.com/physical-templates/uMyXD8iXFTXcbQq2oU54QZiLxhciZR9zXOFPKXfS.jpg',
    galleryUrls: [
      'https://images.bandithcardstore.com/physical-templates/uMyXD8iXFTXcbQq2oU54QZiLxhciZR9zXOFPKXfS.jpg',
    ],
  },
  {
    uuid: '01a239fc-9cae-7323-ba42-3cd6f53c089f',
    title: 'ម៉ូតធៀប Luxury',
    categorySlug: 'the-wedding-day',
    typeSlug: 'luxury',
    price: '0.00',
    description: 'Handcrafted printed invitation set, personalized with your names and event details.',
    imageUrl: 'https://images.bandithcardstore.com/physical-templates/AqXdeV9O4Yv72h0j6UZyyDBXQAfuSPomk1JgIy0w.jpg',
    galleryUrls: [
      'https://images.bandithcardstore.com/physical-templates/AqXdeV9O4Yv72h0j6UZyyDBXQAfuSPomk1JgIy0w.jpg',
    ],
  },

  // Classic (1)
  {
    uuid: '01a239e3-44ff-7109-acc7-58ba96e48534',
    title: 'ម៉ូតធៀប Clasic',
    categorySlug: 'the-wedding-day',
    typeSlug: 'classic',
    price: '0.00',
    description: PREMIUM_PHYS_DESC,
    imageUrl: 'https://images.bandithcardstore.com/physical-templates/5134uj6fjV2RiwaQz7dcg90cfa9B0TAjhh7xRTXi.jpg',
    galleryUrls: [
      'https://images.bandithcardstore.com/physical-templates/5134uj6fjV2RiwaQz7dcg90cfa9B0TAjhh7xRTXi.jpg',
    ],
  },
];

export function getCategoryBySlug(slug: string): Category {
  return (
    CATEGORIES.find((c) => c.slug === slug) || {
      uuid: 'default',
      slug,
      nameKm: 'ពិធីមង្គលអាពាហ៍ពិពាហ៍',
      nameEn: 'The Wedding Day',
      iconUrl: CATEGORIES[2].iconUrl,
    }
  );
}

export function getCategoryName(slug: string, locale: Locale): string {
  const cat = getCategoryBySlug(slug);
  return locale === 'km' ? cat.nameKm : cat.nameEn;
}

export const TRANSLATIONS = {
  km: {
    nav: {
      home: 'ទំព័រដើម',
      digital: 'គំរូអញ្ជើញ',
      giftStore: 'ហាងវត្ថុអនុស្សាវរីយ៍',
      physical: 'ការអញ្ជើញ',
      contact: 'ទំនាក់ទំនង',
      login: 'ចូលគណនី',
      language: 'ភាសា',
    },
    hero: {
      titleLine1: 'លិខិតអញ្ជើញ ឌីជីថល',
      titleLine2: 'សម្រាប់គ្រប់កម្មវិធី',
      subtitle:
        'ជ្រើសរើសគំរូរចនាណាមួយ ហើយកែសម្រួលតាមតម្រូវការរបស់អ្នកបាន ១០០% ជាមួយមុខងារទំនើបជាច្រើន',
      ctaTemplate: 'ជ្រើសរើស Template',
      ctaCustom: 'ស្នើសុំរចនាតាមតម្រូវការ',
      features: [
        { type: 'link' as const, title: 'ផ្ញើតំណភ្ជាប់', sub: 'អញ្ជើញបានមិនកំណត់' },
        { type: 'media' as const, title: 'ចម្រៀង និង រូបភាព', sub: 'វិចិត្រសាលរូបភាព និងបទភ្លេង' },
        { type: 'date' as const, title: 'បង្ហាញកាលបរិច្ឆេទ', sub: 'ច្បាស់លាស់' },
        { type: 'rsvp' as const, title: 'បញ្ជាក់វត្តមាន', sub: 'ដឹងថាភ្ញៀវមកប៉ុន្មាននាក់' },
        { type: 'security' as const, title: 'ធានាទិន្នន័យ', sub: 'សុវត្ថិភាពខ្ពស់' },
      ],
    },
    categories: {
      heading: 'ជ្រើសរើសសេវាកម្មឌីជីថលរបស់អ្នក',
      subtitle:
        'ដើម្បីចាប់ផ្ដើមបង្កើតធៀបអញ្ជើញឌីជីថលដ៏មានន័យ និងប្លែកគេសម្រាប់ភ្ញៀវកិត្តិយសរបស់អ្នក',
    },
    sections: {
      templatesHeading: 'ជ្រើសរើសម៉ូតធៀប',
      templatesHighlight: 'Digital-E-invitation ថ្មីៗ',
      customHeading: 'The Signature',
      customHighlight: 'ឌីហ្សាញតាមតម្រូវការ',
      giftHeading: 'Zoroqt',
      giftHighlight: 'កាដូអាពាហ៍ពិពាហ៍',
      physicalHeading: 'ម៉ូតធៀប Premium',
      physicalHighlight: 'ឌីហ្សាញ និង បោះពុម្ព',
      seeAll: 'មើលទាំងអស់',
      seeAllTier: (tier: string) => `មើល ${tier} ទាំងអស់`,
      buy: 'ប្រើឥតគិតថ្លៃ',
      free: 'ឥតគិតថ្លៃ',
      contact: 'ទាក់ទង',
      viewDetails: 'មើលលម្អិត',
    },
    customBanner: {
      heading: 'រកមិនឃើញម៉ូតដែរពេញចិត្ត?',
      pill: 'យើងនឹងធ្វើការឌីហ្សាញម៉ូតថ្មីពិសេសសម្រាប់អ្នក',
      bullets: [
        'រចនា Layout និង Frame ថ្មីស្រឡាង តាមគំនិតរបស់អ្នក',
        'គូរ Logo អក្សរឆ្លាក់ខ្មែរ Monogram ពិសេសសម្រាប់តែមង្គលការអ្នក',
        'បញ្ចូល Animation ធ្វើឱ្យធៀបមានចលនារស់រវើក និងទាក់ទាញ',
        'ឌីហ្សាញ Theme និងពណ៌ឌីហ្សាញដូចធៀបអញ្ជើញបោះពុម្ពរបស់អ្នក',
      ],
      cta: 'ស្នើសុំឌីហ្សាញតាមតម្រូវការ',
      step1Title: 'ផ្ទុកឡើង',
      step1Sub: 'គំរូ',
      step2Title: 'គំនិតរបស់អ្នក',
    },
    whyChooseUs: {
      heading: 'ហេតុអ្វីជ្រើសរើសយើង?',
      items: [
        { type: 'link' as const, title: 'ផ្ញើ Link', sub: 'អញ្ជើញបានមិនកំណត់' },
        { type: 'media' as const, title: 'ចំរៀង និង រូបភាព', sub: 'Music & Gallery' },
        { type: 'date' as const, title: 'បង្ហាញកាលបរិច្ឆេទ', sub: 'ច្បាស់លាស់' },
        { type: 'rsvp' as const, title: 'RSVP', sub: 'ដឹងថាភ្ញៀវមកប៉ុន្មាននាក់' },
        { type: 'security' as const, title: 'ធានាទិន្នន័យ', sub: 'សុវត្ថិភាពខ្ពស់' },
      ],
    },
    footer: {
      explore: 'រុករក',
      exploreLinks: {
        customDesign: 'ការរចនាតាមតម្រូវការ',
        whyChooseUs: 'ហេតុអ្វីជ្រើសរើសយើង',
        digital: 'គំរូអញ្ជើញ',
        physical: 'ការអញ្ជើញ',
        giftStore: 'ហាងវត្ថុអនុស្សាវរីយ៍',
      },
      legal: 'ផ្លូវច្បាប់',
      legalLinks: {
        terms: 'លក្ខខណ្ឌប្រើប្រាស់',
        privacy: 'គោលការណ៍ឯកជនភាព',
        refund: 'គោលការណ៍បង្វិលសងប្រាក់',
      },
      weAccept: 'យើងទទួល',
      copyright: '© 2026 Zoroqt. រក្សាសិទ្ធិគ្រប់យ៉ាង។',
    },
    catalog: {
      invitationGallery: 'វិចិត្រសាលគំរូអញ្ជើញ',
      digitalTitle: 'គំរូអញ្ជើញឌីជីថល',
      digitalSub: 'ស្វែងរក និងជ្រើសរើសពីបណ្តុំម៉ូតធៀបអញ្ជើញឌីជីថលដ៏ប្រណិតរបស់យើង។',
      giftCollection: 'បណ្តុំកាដូ',
      giftTitle: 'ស្វែងរកកាដូដ៏មានន័យ',
      giftSub: 'រុករកបណ្តុំកាដូរបស់យើង ហើយទាក់ទងមកកាន់ Telegram ដើម្បីបញ្ជាទិញ។',
      printedCollection: 'បណ្តុំធៀបបោះពុម្ព',
      physicalTitle: 'ការអញ្ជើញបោះពុម្ព',
      physicalSub: 'ធៀបបោះពុម្ពប្រណិត និងវត្ថុអនុស្សាវរីយ៍ដែលស៊ីគ្នានឹងធៀបឌីជីថលរបស់អ្នក។',
      all: 'ទាំងអស់',
      allGifts: 'កាដូទាំងអស់',
      standard: 'ស្តង់ដារ',
      customization: 'ឌីហ្សាញតាមតម្រូវការ',
      previous: 'មុន',
      next: 'បន្ទាប់',
      showing: (from: number, to: number, total: number) =>
        `បង្ហាញ ${from}–${to} នៃលទ្ធផលទាំង ${total}`,
    },
    detail: {
      backToTemplates: 'ត្រឡប់ទៅគំរូអញ្ជើញ',
      backToGifts: 'ត្រឡប់ទៅបណ្តុំកាដូ',
      backToPhysical: 'ត្រឡប់ទៅបណ្តុំធៀបបោះពុម្ព',
      coverAndGallery: 'ក្រប និងវិចិត្រសាល',
      previewPhotos: (n: number) => `រូបភាពគំរូ ${n} សន្លឹក`,
      watchVideo: 'មើលវីដេអូ',
      liveDemo: 'មើលគំរូផ្ទាល់',
      invitationDesign: 'ម៉ូតធៀបអញ្ជើញ',
      oneTimePrice: 'ឥតគិតថ្លៃ ១០០%',
      unlockNote: 'គំរូធៀបឌីជីថលទាំងអស់នៅលើ ZoroqtE-invitation.com គឺបើកឱ្យប្រើប្រាស់ កែសម្រួល និងចែករំលែកដោយឥតគិតថ្លៃ ១០០%!',
      buyToUnlock: 'ប្រើគំរូនេះដោយឥតគិតថ្លៃ',
      orderTelegram: 'បញ្ជាទិញតាម Telegram',
      telegramHint:
        'ការបញ្ជាទិញនឹងបើក Telegram — សូមផ្ញើម៉ូតនេះ និងព័ត៌មានកម្មវិធីរបស់អ្នក ក្រុមការងារយើងនឹងបញ្ជាក់ការកម្ម៉ង់។',
      perks: ['សិទ្ធិប្រើប្រាស់ពេញលេញ', 'គ្រប់គ្រងភ្ញៀវ & RSVP', 'តំណភ្ជាប់ចែករំលែកផ្ទាល់ខ្លួន'],
      youMayAlsoLike: 'អ្នកក៏អាចចូលចិត្តផងដែរ',
    },
    modal: {
      title: 'ទិញគំរូធៀប',
      total: 'សរុប',
      emailNote: 'យើងនឹងផ្ញើគណនីចូលប្រើប្រាស់ទៅកាន់អ៊ីមែលរបស់អ្នកបន្ទាប់ពីបង់ប្រាក់។',
      yourName: 'ឈ្មោះរបស់អ្នក',
      namePlaceholder: 'ឧ. សុខ តារា',
      emailAddress: 'អាសយដ្ឋានអ៊ីមែល',
      alreadyAccount: 'មានគណនីរួចហើយមែនទេ?',
      logIn: 'ចូលគណនី',
      telegram: 'TELEGRAM',
      optional: 'ជាជម្រើស',
      havePromo: 'មានលេខកូដបញ្ចុះតម្លៃទេ?',
      promoPlaceholder: 'បញ្ចូលកូដ (ឧ. ZOROQT10)',
      paymentOption: 'ជម្រើសទូទាត់ប្រាក់',
      abaDesc: 'ស្កេនដើម្បីបង់ប្រាក់ជាមួយកម្មវិធីធនាគារណាមួយ',
      continueBtn: 'បន្តទៅការបង់ប្រាក់',
      agreePrefix: 'ដោយបន្ត អ្នកយល់ព្រមតាម',
      and: 'និង',
    },
    login: {
      welcome: 'សូមស្វាគមន៍មកវិញ',
      subtitle: 'ចូលទៅកាន់គណនី Zoroqt របស់អ្នក',
      email: 'អ៊ីមែល',
      password: 'ពាក្យសម្ងាត់',
      rememberMe: 'ចងចាំខ្ញុំ',
      signIn: 'ចូលគណនី',
    },
  },
  en: {
    nav: {
      home: 'Home',
      digital: 'Digital Invitation',
      giftStore: 'Gift Store',
      physical: 'Physical Invitation',
      contact: 'Contact',
      login: 'Log in',
      language: 'Language',
    },
    hero: {
      titleLine1: 'Digital Invitations',
      titleLine2: 'for every celebration',
      subtitle:
        'Choose from many beautiful templates and customize them 100% to perfectly match your event.',
      ctaTemplate: 'Choose a Template',
      ctaCustom: 'Request Custom Design',
      features: [
        { type: 'link' as const, title: 'Invitation Link', sub: 'Send unlimited invites' },
        { type: 'media' as const, title: 'Photos & Music', sub: 'Photo gallery and wedding songs' },
        { type: 'date' as const, title: 'Event Date', sub: 'Clear schedule' },
        { type: 'rsvp' as const, title: 'RSVP', sub: 'Know your headcount' },
        { type: 'security' as const, title: 'Data Protection', sub: 'Bank-level security' },
      ],
    },
    categories: {
      heading: 'Choose Your Digital Service',
      subtitle:
        'Start creating a meaningful, one-of-a-kind digital invitation for your honored guests.',
    },
    sections: {
      templatesHeading: 'Choosing Design',
      templatesHighlight: 'Digital-E-invitation',
      customHeading: 'The Signature',
      customHighlight: 'Custom Design',
      giftHeading: 'Zoroqt',
      giftHighlight: 'Gift Store',
      physicalHeading: 'Premium Wedding Invitation',
      physicalHighlight: 'Design & Printing',
      seeAll: 'See all',
      seeAllTier: (tier: string) => `See all ${tier}`,
      buy: 'Use Free',
      free: 'FREE',
      contact: 'Contact',
      viewDetails: 'View Details',
    },
    customBanner: {
      heading: "Can't find a design you love?",
      pill: "We'll design a brand-new, one-of-a-kind template just for you",
      bullets: [
        'Fresh Layout and Frame designs, built around your idea',
        'Custom Logo or Khmer monogram lettering, made just for your wedding',
        'Add Animation that brings your invitation to life and grabs attention',
        'Theme and color design that matches your printed invitation',
      ],
      cta: 'Request a Custom Design',
      step1Title: 'Upload',
      step1Sub: 'Sample',
      step2Title: 'Your Idea',
    },
    whyChooseUs: {
      heading: 'Why Choose Us?',
      items: [
        { type: 'link' as const, title: 'Send a Link', sub: 'Unlimited invitations' },
        { type: 'media' as const, title: 'Music & Photos', sub: 'Music & Gallery' },
        { type: 'date' as const, title: 'Show the Date', sub: 'Clearly displayed' },
        { type: 'rsvp' as const, title: 'RSVP', sub: 'Know how many guests are coming' },
        { type: 'security' as const, title: 'Data Protection', sub: 'High-level security' },
      ],
    },
    footer: {
      explore: 'Explore',
      exploreLinks: {
        customDesign: 'Custom Design',
        whyChooseUs: 'Why Choose Us',
        digital: 'Digital Invitation',
        physical: 'Physical Invitation',
        giftStore: 'Gift Store',
      },
      legal: 'Legal',
      legalLinks: {
        terms: 'Terms & Conditions',
        privacy: 'Privacy Policy',
        refund: 'Refund Policy',
      },
      weAccept: 'We accept',
      copyright: '© 2026 Zoroqt. All rights reserved.',
    },
    catalog: {
      invitationGallery: 'INVITATION GALLERY',
      digitalTitle: 'Digital Invitation',
      digitalSub: 'Browse and choose from our collection of invitation designs.',
      giftCollection: 'GIFT COLLECTION',
      giftTitle: 'Find a meaningful gift',
      giftSub: 'Browse our gift collection and contact us on Telegram to place your order.',
      printedCollection: 'PRINTED COLLECTION',
      physicalTitle: 'Physical Invitation',
      physicalSub: 'Premium printed cards and keepsakes to match your digital invitation.',
      all: 'All',
      allGifts: 'All gifts',
      standard: 'Standard',
      customization: 'Customization',
      previous: 'Previous',
      next: 'Next',
      showing: (from: number, to: number, total: number) =>
        `Showing ${from}–${to} of ${total} results`,
    },
    detail: {
      backToTemplates: 'Back to templates',
      backToGifts: 'Back to gift collection',
      backToPhysical: 'Back to collection',
      coverAndGallery: 'COVER & GALLERY',
      previewPhotos: (n: number) => `${n} preview photos`,
      watchVideo: 'Watch Video',
      liveDemo: 'Live Demo',
      invitationDesign: 'Invitation design',
      oneTimePrice: '100% Free Forever',
      unlockNote: 'All digital invitation templates on ZoroqtE-invitation.com are 100% free to customize, preview, and share with unlimited guests!',
      buyToUnlock: 'Use This Template Free',
      orderTelegram: 'Order via Telegram',
      telegramHint:
        'Ordering opens Telegram — send us this item and your event details, and we will confirm your order.',
      perks: ['Full template access', 'RSVP & guest management', 'Unique shareable URL'],
      youMayAlsoLike: 'You may also like',
    },
    modal: {
      title: 'Buy template',
      total: 'Total',
      emailNote: "We'll email your login after payment.",
      yourName: 'YOUR NAME',
      namePlaceholder: 'e.g. Sok Dara',
      emailAddress: 'EMAIL ADDRESS',
      alreadyAccount: 'Already have an account?',
      logIn: 'Log in',
      telegram: 'TELEGRAM',
      optional: 'Optional',
      havePromo: 'Have a promo code?',
      promoPlaceholder: 'Promo code · Optional (try ZOROQT10)',
      paymentOption: 'PAYMENT OPTION',
      abaDesc: 'Scan to pay with any banking app',
      continueBtn: 'Continue to payment',
      agreePrefix: 'By continuing, you agree to our',
      and: 'and',
    },
    login: {
      welcome: 'Welcome back',
      subtitle: 'Sign in to your account',
      email: 'Email',
      password: 'Password',
      rememberMe: 'Remember me',
      signIn: 'Sign in',
    },
  },
};
