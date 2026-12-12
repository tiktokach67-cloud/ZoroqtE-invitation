import { DIGITAL_TEMPLATES, DigitalTemplate } from './catalog';

export type CrestMotif =
  | 'fountain'
  | 'damask'
  | 'engagement'
  | 'starry'
  | 'colonnade'
  | 'magnolia'
  | 'angkor'
  | 'pkachan'
  | 'kbarch'
  | 'chantrea'
  | 'khmer-silk'
  | 'apsara'
  | 'chandelier'
  | 'crown'
  | 'palace-marble'
  | 'royal-rings'
  | 'lotus-boat'
  | 'housewarming'
  | 'bespoke';

export interface TemplateTheme {
  uuid: string;
  name: string;
  series: 'PHKA' | 'BORAN' | 'ROYAL' | 'SIGNATURE';
  ceremonyType: 'wedding' | 'engagement' | 'housewarming';
  isDark: boolean;
  bgGradient: string;
  surfaceBg: string;
  surfaceBorder: string;
  plaqueBg: string;
  plaqueBorder: string;
  primaryText: string;
  secondaryText: string;
  accentColor: string;
  buttonGradient: string;
  buttonText: string;
  particleColor: string;
  motif: CrestMotif;
  coverBackdropOpacity: number;
}

export const TEMPLATE_THEMES: Record<string, TemplateTheme> = {
  // 1. PHKA_Blossom — Sky-blue & gold European fountain garden
  '01a1b0d4-e8ca-7021-b297-d0f07e380247': {
    uuid: '01a1b0d4-e8ca-7021-b297-d0f07e380247',
    name: 'PHKA_Blossom',
    series: 'PHKA',
    ceremonyType: 'wedding',
    isDark: false,
    bgGradient: 'linear-gradient(180deg, #eef4fb 0%, #fdf8ee 48%, #dce7f5 100%)',
    surfaceBg: 'rgba(255, 255, 255, 0.84)',
    surfaceBorder: 'rgba(155, 126, 74, 0.35)',
    plaqueBg: 'rgba(253, 250, 240, 0.94)',
    plaqueBorder: '#a88444',
    primaryText: '#4c381b',
    secondaryText: '#68553a',
    accentColor: '#8f6b29',
    buttonGradient: 'linear-gradient(180deg, #faf3df 0%, #dfc998 100%)',
    buttonText: '#4f3916',
    particleColor: '#7ea8d8',
    motif: 'fountain',
    coverBackdropOpacity: 0.18,
  },

  // 2. PHKA_Daisy — Sage-olive & champagne botanical damask
  '01a1bba2-1b69-7234-842a-f88761ddccb6': {
    uuid: '01a1bba2-1b69-7234-842a-f88761ddccb6',
    name: 'PHKA_Daisy',
    series: 'PHKA',
    ceremonyType: 'wedding',
    isDark: false,
    bgGradient: 'linear-gradient(180deg, #f5f5eb 0%, #e4e7d4 52%, #cfd5bc 100%)',
    surfaceBg: 'rgba(252, 251, 245, 0.85)',
    surfaceBorder: 'rgba(117, 124, 78, 0.38)',
    plaqueBg: 'rgba(250, 247, 235, 0.94)',
    plaqueBorder: '#8c773c',
    primaryText: '#3f4526',
    secondaryText: '#5c6142',
    accentColor: '#7e6829',
    buttonGradient: 'linear-gradient(180deg, #f7f1dc 0%, #d8ca9c 100%)',
    buttonText: '#423b1c',
    particleColor: '#b59c52',
    motif: 'damask',
    coverBackdropOpacity: 0.16,
  },

  // 3. PHKA_Rose — Blush rose & pastel lake Engagement
  '01a1bbb3-699b-709a-bd46-9dcb6fc3eca7': {
    uuid: '01a1bbb3-699b-709a-bd46-9dcb6fc3eca7',
    name: 'PHKA_Rose',
    series: 'PHKA',
    ceremonyType: 'engagement',
    isDark: false,
    bgGradient: 'linear-gradient(180deg, #fff3f6 0%, #f9eef3 50%, #e4eef8 100%)',
    surfaceBg: 'rgba(255, 255, 255, 0.86)',
    surfaceBorder: 'rgba(176, 102, 124, 0.34)',
    plaqueBg: 'rgba(255, 249, 251, 0.95)',
    plaqueBorder: '#b56c82',
    primaryText: '#5e2d3d',
    secondaryText: '#7a4b5a',
    accentColor: '#a24e68',
    buttonGradient: 'linear-gradient(180deg, #fde8ee 0%, #e6b8c7 100%)',
    buttonText: '#592637',
    particleColor: '#e38ca5',
    motif: 'engagement',
    coverBackdropOpacity: 0.18,
  },

  // 4. PHKA_Violet — Royal midnight violet & celestial gold (DARK)
  '01a1d069-4019-73a3-9abe-dce626ea095b': {
    uuid: '01a1d069-4019-73a3-9abe-dce626ea095b',
    name: 'PHKA_Violet',
    series: 'PHKA',
    ceremonyType: 'wedding',
    isDark: true,
    bgGradient: 'linear-gradient(180deg, #1d163d 0%, #2c2159 52%, #191236 100%)',
    surfaceBg: 'rgba(42, 32, 84, 0.78)',
    surfaceBorder: 'rgba(232, 200, 125, 0.38)',
    plaqueBg: 'rgba(250, 241, 215, 0.95)',
    plaqueBorder: '#e5c16c',
    primaryText: '#f7e5b7',
    secondaryText: '#dfd1ec',
    accentColor: '#f2cc76',
    buttonGradient: 'linear-gradient(180deg, #f5dc9c 0%, #c9a14a 100%)',
    buttonText: '#261a08',
    particleColor: '#f5d787',
    motif: 'starry',
    coverBackdropOpacity: 0.24,
  },

  // 5. PHKA_Bloom_Luxe — Ivory wisteria & emerald garden pavilion
  '01a1d06b-952c-71fb-a4d7-7cb6785189b9': {
    uuid: '01a1d06b-952c-71fb-a4d7-7cb6785189b9',
    name: 'PHKA_Bloom_Luxe',
    series: 'PHKA',
    ceremonyType: 'wedding',
    isDark: false,
    bgGradient: 'linear-gradient(180deg, #fafbf7 0%, #eef3ea 50%, #dce6d8 100%)',
    surfaceBg: 'rgba(255, 255, 255, 0.88)',
    surfaceBorder: 'rgba(95, 130, 102, 0.34)',
    plaqueBg: 'rgba(252, 250, 242, 0.95)',
    plaqueBorder: '#7d9674',
    primaryText: '#2f4534',
    secondaryText: '#516655',
    accentColor: '#8b6d35',
    buttonGradient: 'linear-gradient(180deg, #f4efe0 0%, #d4c49c 100%)',
    buttonText: '#33422f',
    particleColor: '#88ad8d',
    motif: 'colonnade',
    coverBackdropOpacity: 0.18,
  },

  // 6. PHKA_Magnolia — Warm pearl blush & bronze-gold magnolia
  '01a1d06d-2edf-735d-bec6-52f3bb7bec1e': {
    uuid: '01a1d06d-2edf-735d-bec6-52f3bb7bec1e',
    name: 'PHKA_Magnolia',
    series: 'PHKA',
    ceremonyType: 'wedding',
    isDark: false,
    bgGradient: 'linear-gradient(180deg, #fdf8f3 0%, #f5e9dd 52%, #ead7c5 100%)',
    surfaceBg: 'rgba(255, 252, 249, 0.86)',
    surfaceBorder: 'rgba(163, 117, 91, 0.35)',
    plaqueBg: 'rgba(255, 250, 245, 0.95)',
    plaqueBorder: '#ad7d5c',
    primaryText: '#543828',
    secondaryText: '#755442',
    accentColor: '#996645',
    buttonGradient: 'linear-gradient(180deg, #faeee2 0%, #DFC0A5 100%)',
    buttonText: '#4f3222',
    particleColor: '#d19a77',
    motif: 'magnolia',
    coverBackdropOpacity: 0.18,
  },

  // 7. BORAN_Angkor — Twilight Angkor Indigo & Temple Gold (DARK)
  '01a06755-f425-72c1-bebf-635df9b4038e': {
    uuid: '01a06755-f425-72c1-bebf-635df9b4038e',
    name: 'BORAN_Angkor',
    series: 'BORAN',
    ceremonyType: 'wedding',
    isDark: true,
    bgGradient: 'linear-gradient(180deg, #231e4f 0%, #2f2963 52%, #1b173d 100%)',
    surfaceBg: 'rgba(41, 35, 92, 0.80)',
    surfaceBorder: 'rgba(227, 193, 116, 0.4)',
    plaqueBg: 'rgba(45, 38, 96, 0.92)',
    plaqueBorder: '#deb862',
    primaryText: '#f5dfaa',
    secondaryText: '#d5cee8',
    accentColor: '#ecc872',
    buttonGradient: 'linear-gradient(180deg, #f3d78d 0%, #c49a3d 100%)',
    buttonText: '#261a05',
    particleColor: '#f0ce7a',
    motif: 'angkor',
    coverBackdropOpacity: 0.25,
  },

  // 8. BORAN_Pkachan — Deep Khmer Burgundy Silk & Gold Pkachan Mandala (DARK)
  '01a0128c-222f-718f-9fde-614776b8ba8a': {
    uuid: '01a0128c-222f-718f-9fde-614776b8ba8a',
    name: 'BORAN_Pkachan',
    series: 'BORAN',
    ceremonyType: 'wedding',
    isDark: true,
    bgGradient: 'linear-gradient(180deg, #5e2228 0%, #4a191e 55%, #331014 100%)',
    surfaceBg: 'rgba(84, 29, 35, 0.82)',
    surfaceBorder: 'rgba(235, 199, 128, 0.42)',
    plaqueBg: 'rgba(72, 23, 28, 0.92)',
    plaqueBorder: '#e2bd74',
    primaryText: '#fae4b4',
    secondaryText: '#ebd3c8',
    accentColor: '#f3cb78',
    buttonGradient: 'linear-gradient(180deg, #f4da9b 0%, #c79c44 100%)',
    buttonText: '#331109',
    particleColor: '#f2ca79',
    motif: 'pkachan',
    coverBackdropOpacity: 0.28,
  },

  // 9. BORAN_Khemara — Classical Khmer Sandstone & Temple Brass
  '01a0128c-2221-71ca-963a-91b85b13fecf': {
    uuid: '01a0128c-2221-71ca-963a-91b85b13fecf',
    name: 'BORAN_Khemara',
    series: 'BORAN',
    ceremonyType: 'wedding',
    isDark: false,
    bgGradient: 'linear-gradient(180deg, #f8f2e4 0%, #ece0c8 52%, #dfd0b2 100%)',
    surfaceBg: 'rgba(255, 251, 242, 0.86)',
    surfaceBorder: 'rgba(156, 117, 56, 0.38)',
    plaqueBg: 'rgba(253, 248, 236, 0.95)',
    plaqueBorder: '#a87d39',
    primaryText: '#4f3816',
    secondaryText: '#6e532b',
    accentColor: '#8f6520',
    buttonGradient: 'linear-gradient(180deg, #f5e7c6 0%, #d4b475 100%)',
    buttonText: '#452f0f',
    particleColor: '#c99c49',
    motif: 'kbarch',
    coverBackdropOpacity: 0.2,
  },

  // 10. BORAN_Chantrea — Roasted Bronze & 24k Gold Moon Crest (DARK)
  '01a08ead-7922-73ba-afbf-530548a9ff53': {
    uuid: '01a08ead-7922-73ba-afbf-530548a9ff53',
    name: 'BORAN_Chantrea',
    series: 'BORAN',
    ceremonyType: 'wedding',
    isDark: true,
    bgGradient: 'linear-gradient(180deg, #633d19 0%, #4d2e11 54%, #361e09 100%)',
    surfaceBg: 'rgba(87, 53, 20, 0.82)',
    surfaceBorder: 'rgba(242, 206, 126, 0.44)',
    plaqueBg: 'rgba(74, 44, 15, 0.92)',
    plaqueBorder: '#ebc36c',
    primaryText: '#fce8b8',
    secondaryText: '#ead8b5',
    accentColor: '#f7cf74',
    buttonGradient: 'linear-gradient(180deg, #f8df9c 0%, #cc9f3f 100%)',
    buttonText: '#2e1a04',
    particleColor: '#f7d37e',
    motif: 'chantrea',
    coverBackdropOpacity: 0.28,
  },

  // 11. BORAN_Khmer — Imperial Crimson Brocade & Gold Silk (DARK)
  '01a129bf-533c-73b7-bdb7-2806ba0dfe7c': {
    uuid: '01a129bf-533c-73b7-bdb7-2806ba0dfe7c',
    name: 'BORAN_Khmer',
    series: 'BORAN',
    ceremonyType: 'wedding',
    isDark: true,
    bgGradient: 'linear-gradient(180deg, #701c1f 0%, #541215 54%, #380a0c 100%)',
    surfaceBg: 'rgba(94, 22, 25, 0.82)',
    surfaceBorder: 'rgba(245, 208, 125, 0.44)',
    plaqueBg: 'rgba(80, 17, 20, 0.93)',
    plaqueBorder: '#ecc368',
    primaryText: '#fce7b6',
    secondaryText: '#f0d5c9',
    accentColor: '#f7cf72',
    buttonGradient: 'linear-gradient(180deg, #f7dd97 0%, #c99a38 100%)',
    buttonText: '#300c05',
    particleColor: '#f5ce73',
    motif: 'khmer-silk',
    coverBackdropOpacity: 0.25,
  },

  // 12. BORAN_Apsara — Temple Terracotta & Celestial Apsara Lotus (DARK)
  '01a11490-50fe-725b-9f93-1d74b568e11e': {
    uuid: '01a11490-50fe-725b-9f93-1d74b568e11e',
    name: 'BORAN_Apsara',
    series: 'BORAN',
    ceremonyType: 'wedding',
    isDark: true,
    bgGradient: 'linear-gradient(180deg, #542c1e 0%, #3f2015 55%, #29130c 100%)',
    surfaceBg: 'rgba(77, 40, 27, 0.82)',
    surfaceBorder: 'rgba(238, 198, 124, 0.42)',
    plaqueBg: 'rgba(66, 33, 21, 0.93)',
    plaqueBorder: '#e5bc6d',
    primaryText: '#fae5ba',
    secondaryText: '#e8d2be',
    accentColor: '#f3c977',
    buttonGradient: 'linear-gradient(180deg, #f6dc9b 0%, #c8983e 100%)',
    buttonText: '#2b1306',
    particleColor: '#f4cb7a',
    motif: 'apsara',
    coverBackdropOpacity: 0.26,
  },

  // 13. ROYAL_Imperial — Midnight Palace Navy & Crystal Chandelier (DARK)
  '01a0cc44-2dfc-73cf-b18d-b3d7b54c0299': {
    uuid: '01a0cc44-2dfc-73cf-b18d-b3d7b54c0299',
    name: 'ROYAL_Imperial',
    series: 'ROYAL',
    ceremonyType: 'wedding',
    isDark: true,
    bgGradient: 'linear-gradient(180deg, #16233d 0%, #1d2e4f 52%, #0e182b 100%)',
    surfaceBg: 'rgba(26, 42, 74, 0.82)',
    surfaceBorder: 'rgba(230, 198, 130, 0.42)',
    plaqueBg: 'rgba(21, 35, 62, 0.93)',
    plaqueBorder: '#e2bf74',
    primaryText: '#f7e6bd',
    secondaryText: '#cbd6e8',
    accentColor: '#f0cc7d',
    buttonGradient: 'linear-gradient(180deg, #f5de9e 0%, #c49e47 100%)',
    buttonText: '#121c2e',
    particleColor: '#f2d388',
    motif: 'chandelier',
    coverBackdropOpacity: 0.25,
  },

  // 14. ROYAL_Crown — Regal Ruby Velvet & Golden Crown (DARK)
  '01a0cc2e-63f8-726d-9dd3-5d5c1e1498ba': {
    uuid: '01a0cc2e-63f8-726d-9dd3-5d5c1e1498ba',
    name: 'ROYAL_Crown',
    series: 'ROYAL',
    ceremonyType: 'wedding',
    isDark: true,
    bgGradient: 'linear-gradient(180deg, #4f111d 0%, #3b0b15 55%, #24050b 100%)',
    surfaceBg: 'rgba(72, 16, 28, 0.82)',
    surfaceBorder: 'rgba(242, 209, 132, 0.45)',
    plaqueBg: 'rgba(60, 12, 22, 0.93)',
    plaqueBorder: '#ecc771',
    primaryText: '#fce9be',
    secondaryText: '#edd2d6',
    accentColor: '#f7d279',
    buttonGradient: 'linear-gradient(180deg, #fae2a0 0%, #cca043 100%)',
    buttonText: '#2b070e',
    particleColor: '#f7d47c',
    motif: 'crown',
    coverBackdropOpacity: 0.26,
  },

  // 15. ROYAL_Majesty — Grand Ivory Marble & Brushed Palace Gold
  '01a0cc3d-b04c-7245-9357-e68e0cf55812': {
    uuid: '01a0cc3d-b04c-7245-9357-e68e0cf55812',
    name: 'ROYAL_Majesty',
    series: 'ROYAL',
    ceremonyType: 'wedding',
    isDark: false,
    bgGradient: 'linear-gradient(180deg, #fcf9f2 0%, #f1e8d6 52%, #e5d8bf 100%)',
    surfaceBg: 'rgba(255, 253, 248, 0.88)',
    surfaceBorder: 'rgba(168, 132, 68, 0.38)',
    plaqueBg: 'rgba(255, 251, 242, 0.96)',
    plaqueBorder: '#b88f46',
    primaryText: '#473414',
    secondaryText: '#69532d',
    accentColor: '#997024',
    buttonGradient: 'linear-gradient(180deg, #faf0d4 0%, #d9be82 100%)',
    buttonText: '#422f0f',
    particleColor: '#cca24e',
    motif: 'palace-marble',
    coverBackdropOpacity: 0.18,
  },

  // 16. ROYAL_LEGAL — Royal Emerald Jade Engagement (DARK)
  '01a22a56-8b0d-7266-8c5f-9f540a55af0b': {
    uuid: '01a22a56-8b0d-7266-8c5f-9f540a55af0b',
    name: 'ROYAL_LEGAL',
    series: 'ROYAL',
    ceremonyType: 'engagement',
    isDark: true,
    bgGradient: 'linear-gradient(180deg, #133830 0%, #19473d 52%, #0c2620 100%)',
    surfaceBg: 'rgba(22, 62, 53, 0.82)',
    surfaceBorder: 'rgba(232, 202, 132, 0.42)',
    plaqueBg: 'rgba(18, 52, 44, 0.93)',
    plaqueBorder: '#e3c072',
    primaryText: '#f7e7be',
    secondaryText: '#cce0da',
    accentColor: '#f0cc7a',
    buttonGradient: 'linear-gradient(180deg, #f6df9e 0%, #c69f46 100%)',
    buttonText: '#0e2620',
    particleColor: '#f0cf81',
    motif: 'royal-rings',
    coverBackdropOpacity: 0.25,
  },

  // 17. Signature Custom_ដ.ធ — Khmer Lotus River Emerald & Gold (DARK)
  '01a13dfa-14a1-705d-93ae-d0b3894fdbb2': {
    uuid: '01a13dfa-14a1-705d-93ae-d0b3894fdbb2',
    name: 'Signature Custom_ដ.ធ',
    series: 'SIGNATURE',
    ceremonyType: 'wedding',
    isDark: true,
    bgGradient: 'linear-gradient(180deg, #1b2e1d 0%, #243b26 52%, #111f13 100%)',
    surfaceBg: 'rgba(30, 50, 32, 0.82)',
    surfaceBorder: 'rgba(226, 198, 125, 0.42)',
    plaqueBg: 'rgba(25, 43, 27, 0.93)',
    plaqueBorder: '#dfc06e',
    primaryText: '#f6e7bd',
    secondaryText: '#cfe0ce',
    accentColor: '#ebd07c',
    buttonGradient: 'linear-gradient(180deg, #f5df9d 0%, #c29e44 100%)',
    buttonText: '#162415',
    particleColor: '#ebd284',
    motif: 'lotus-boat',
    coverBackdropOpacity: 0.32,
  },

  // 18. Signature Custom_រ.ស — Bespoke Warm Sepia & Gold Crest
  '01a1ed76-7f49-73ce-ac3e-c6d36f59fafc': {
    uuid: '01a1ed76-7f49-73ce-ac3e-c6d36f59fafc',
    name: 'Signature Custom_រ.ស',
    series: 'SIGNATURE',
    ceremonyType: 'wedding',
    isDark: false,
    bgGradient: 'linear-gradient(180deg, #faf4e8 0%, #efe3cc 52%, #e3d1b1 100%)',
    surfaceBg: 'rgba(255, 252, 245, 0.87)',
    surfaceBorder: 'rgba(158, 118, 62, 0.38)',
    plaqueBg: 'rgba(255, 250, 240, 0.95)',
    plaqueBorder: '#ad8244',
    primaryText: '#4c3517',
    secondaryText: '#6e522d',
    accentColor: '#916626',
    buttonGradient: 'linear-gradient(180deg, #f7ead0 0%, #d6b87c 100%)',
    buttonText: '#422c10',
    particleColor: '#c99b49',
    motif: 'bespoke',
    coverBackdropOpacity: 0.24,
  },

  // 19. The signature_Housewarming V_M — Luxury Villa Housewarming Ceremony
  '01a17afd-ff7b-7155-9976-b1562878c1ee': {
    uuid: '01a17afd-ff7b-7155-9976-b1562878c1ee',
    name: 'The signature_Housewarming V_M',
    series: 'SIGNATURE',
    ceremonyType: 'housewarming',
    isDark: false,
    bgGradient: 'linear-gradient(180deg, #fbf7ef 0%, #f0e5d2 52%, #e3d3b7 100%)',
    surfaceBg: 'rgba(255, 253, 248, 0.88)',
    surfaceBorder: 'rgba(156, 119, 68, 0.38)',
    plaqueBg: 'rgba(255, 251, 242, 0.96)',
    plaqueBorder: '#ab8348',
    primaryText: '#473419',
    secondaryText: '#695130',
    accentColor: '#8c6428',
    buttonGradient: 'linear-gradient(180deg, #f8ecd2 0%, #d6ba80 100%)',
    buttonText: '#3f2c11',
    particleColor: '#c79c50',
    motif: 'housewarming',
    coverBackdropOpacity: 0.24,
  },

  // 20. Signature Custom_ទ.ន — Misty Garden Teal & Luminous Gold (DARK)
  '01a14e07-0b5f-73f0-ad19-29fe1a943161': {
    uuid: '01a14e07-0b5f-73f0-ad19-29fe1a943161',
    name: 'Signature Custom_ទ.ន',
    series: 'SIGNATURE',
    ceremonyType: 'wedding',
    isDark: true,
    bgGradient: 'linear-gradient(180deg, #183236 0%, #204247 52%, #102326 100%)',
    surfaceBg: 'rgba(27, 57, 61, 0.82)',
    surfaceBorder: 'rgba(230, 201, 133, 0.42)',
    plaqueBg: 'rgba(21, 46, 50, 0.93)',
    plaqueBorder: '#dfc074',
    primaryText: '#f7e7bf',
    secondaryText: '#cbe0e3',
    accentColor: '#eed080',
    buttonGradient: 'linear-gradient(180deg, #f6e0a0 0%, #c49f48 100%)',
    buttonText: '#102426',
    particleColor: '#edd185',
    motif: 'bespoke',
    coverBackdropOpacity: 0.28,
  },

  // 21. Signature Custom_ស.ស — Golden Hour Palace Courtyard (DARK)
  '01a109c1-a94e-735a-8c8f-5c489ef9d871': {
    uuid: '01a109c1-a94e-735a-8c8f-5c489ef9d871',
    name: 'Signature Custom_ស.ស',
    series: 'SIGNATURE',
    ceremonyType: 'wedding',
    isDark: true,
    bgGradient: 'linear-gradient(180deg, #3d2a1d 0%, #4f3726 52%, #261910 100%)',
    surfaceBg: 'rgba(66, 46, 32, 0.82)',
    surfaceBorder: 'rgba(238, 203, 130, 0.42)',
    plaqueBg: 'rgba(54, 37, 25, 0.93)',
    plaqueBorder: '#e6c06e',
    primaryText: '#fae7bc',
    secondaryText: '#e6d3c1',
    accentColor: '#f3cd78',
    buttonGradient: 'linear-gradient(180deg, #f7df9d 0%, #c79b42 100%)',
    buttonText: '#291a0e',
    particleColor: '#f3ce7b',
    motif: 'kbarch',
    coverBackdropOpacity: 0.28,
  },

  // 22. Signature Custom_ណ.ហ — Romantic Pearl & Rose-Bronze Wreath
  '01a0cc3a-43d8-72c6-92e0-cf2e87731e49': {
    uuid: '01a0cc3a-43d8-72c6-92e0-cf2e87731e49',
    name: 'Signature Custom_ណ.ហ',
    series: 'SIGNATURE',
    ceremonyType: 'wedding',
    isDark: false,
    bgGradient: 'linear-gradient(180deg, #fcf5f2 0%, #f4e5de 52%, #e8d2c8 100%)',
    surfaceBg: 'rgba(255, 252, 250, 0.88)',
    surfaceBorder: 'rgba(166, 112, 92, 0.36)',
    plaqueBg: 'rgba(255, 249, 246, 0.95)',
    plaqueBorder: '#b37862',
    primaryText: '#523226',
    secondaryText: '#734d3e',
    accentColor: '#9c6049',
    buttonGradient: 'linear-gradient(180deg, #faeae3 0%, #deb9aa 100%)',
    buttonText: '#4d2d22',
    particleColor: '#cf8e76',
    motif: 'magnolia',
    coverBackdropOpacity: 0.22,
  },
};

export function resolveTemplateAndTheme(uuidOrName?: string | null): {
  template: DigitalTemplate;
  theme: TemplateTheme;
} {
  const found =
    (uuidOrName &&
      DIGITAL_TEMPLATES.find(
        (t) => t.uuid === uuidOrName || t.name.toLowerCase() === uuidOrName.toLowerCase()
      )) ||
    DIGITAL_TEMPLATES[0];

  const theme = TEMPLATE_THEMES[found.uuid] || TEMPLATE_THEMES[DIGITAL_TEMPLATES[0].uuid];
  return { template: found, theme };
}
