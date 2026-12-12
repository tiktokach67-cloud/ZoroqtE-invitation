import React, { createContext, useContext, useEffect, useState } from 'react';
import { DIGITAL_TEMPLATES, DigitalTemplate, Locale, TRANSLATIONS } from '../data/catalog';

export interface AuthUser {
  name: string;
  email: string;
  role: 'Owner' | 'Customer';
}

export interface CustomEventConfig {
  templateUuid: string;
  templateName: string;
  monogramInitial: string;
  monogramSecond: string;
  groomName: string;
  brideName: string;
  groomParents: string;
  brideParents: string;
  dateText: string;
  buddhistDateText: string;
  venueText: string;
  mapUrl: string;
  abaAccountName: string;
  abaAccountNumber: string;
}

export interface GuestEntry {
  id: string;
  name: string;
  side: 'Groom' | 'Bride';
  status: 'Confirmed' | 'Pending';
  guestsCount: number;
  giftUsd: number;
  wish?: string;
}

export const DEFAULT_EVENT: CustomEventConfig = {
  templateUuid: DIGITAL_TEMPLATES[0].uuid,
  templateName: DIGITAL_TEMPLATES[0].name,
  monogramInitial: 'S',
  monogramSecond: 'V',
  groomName: 'សុវណ្ណារា រិទ្ធីពល',
  brideName: 'ចាន់ សុភាវតី',
  groomParents: 'លោក សុវណ្ណ រិទ្ធី & លោកស្រី គឹម សុផល្លី',
  brideParents: 'លោក ចាន់ ដារា & លោកស្រី សេង សុភា',
  dateText: 'ថ្ងៃសៅរ៍ ទី១២ ខែធ្នូ ឆ្នាំ២០២៦',
  buddhistDateText: 'ត្រូវនឹងថ្ងៃ ៥កើត ខែមិគសិរ ឆ្នាំមមី អដ្ឋស័ក ពុទ្ធសករាជ ២៥៧០',
  venueText:
    'វេលាម៉ោង ៥:០០ នាទីល្ងាចនៅ សួនអង្គរភោជនីយដ្ឋាន ស្ថិតនៅ ផ្លូវលេខ៦០, សង្កាត់ស្វាយដង្គំ, សៀមរាប',
  mapUrl: 'https://maps.google.com/?q=Siem+Reap+Road+60',
  abaAccountName: 'SOVANNARA & SOPHEAVATEY',
  abaAccountNumber: '010 889 888',
};

/**
 * Unicode-safe compact Base64 URL encoding so shared links carry the selected template
 * and edited Khmer/English event details to any guest's device without a database.
 */
export function encodeSharePayload(cfg: CustomEventConfig): string {
  try {
    const compact = {
      u: cfg.templateUuid,
      m1: cfg.monogramInitial,
      m2: cfg.monogramSecond,
      gn: cfg.groomName,
      bn: cfg.brideName,
      gp: cfg.groomParents,
      bp: cfg.brideParents,
      dt: cfg.dateText,
      bd: cfg.buddhistDateText,
      vn: cfg.venueText,
      mp: cfg.mapUrl,
      an: cfg.abaAccountName,
      ac: cfg.abaAccountNumber,
    };
    const json = JSON.stringify(compact);
    const b64 = btoa(unescape(encodeURIComponent(json)));
    return b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  } catch {
    return '';
  }
}

export function decodeSharePayload(encoded: string | null): Partial<CustomEventConfig> | null {
  if (!encoded) return null;
  try {
    let b64 = encoded.replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    const json = decodeURIComponent(escape(atob(b64)));
    const p = JSON.parse(json);
    const tmpl = DIGITAL_TEMPLATES.find((t) => t.uuid === p.u);
    return {
      templateUuid: p.u || DEFAULT_EVENT.templateUuid,
      templateName: tmpl?.name || DEFAULT_EVENT.templateName,
      monogramInitial: p.m1 ?? DEFAULT_EVENT.monogramInitial,
      monogramSecond: p.m2 ?? DEFAULT_EVENT.monogramSecond,
      groomName: p.gn ?? DEFAULT_EVENT.groomName,
      brideName: p.bn ?? DEFAULT_EVENT.brideName,
      groomParents: p.gp ?? DEFAULT_EVENT.groomParents,
      brideParents: p.bp ?? DEFAULT_EVENT.brideParents,
      dateText: p.dt ?? DEFAULT_EVENT.dateText,
      buddhistDateText: p.bd ?? DEFAULT_EVENT.buddhistDateText,
      venueText: p.vn ?? DEFAULT_EVENT.venueText,
      mapUrl: p.mp ?? DEFAULT_EVENT.mapUrl,
      abaAccountName: p.an ?? DEFAULT_EVENT.abaAccountName,
      abaAccountNumber: p.ac ?? DEFAULT_EVENT.abaAccountNumber,
    };
  } catch {
    return null;
  }
}

const DEFAULT_GUESTS: GuestEntry[] = [
  {
    id: 'g-1',
    name: 'ឯកឧត្តម សុខ តារា និង លោកជំទាវ',
    side: 'Groom',
    status: 'Confirmed',
    guestsCount: 2,
    giftUsd: 200,
    wish: 'សូមជូនពរគូស្វាមីភរិយាថ្មី សុភមង្គលជារៀងរហូត!',
  },
  {
    id: 'g-2',
    name: 'លោក ចាន់ វិសាល និង ភរិយា',
    side: 'Bride',
    status: 'Confirmed',
    guestsCount: 2,
    giftUsd: 100,
    wish: 'រីករាយថ្ងៃមង្គលការ ស្រឡាញ់គ្នាដល់ចាស់កោងខ្នង។',
  },
  {
    id: 'g-3',
    name: 'កញ្ញា លី សុជាតា',
    side: 'Bride',
    status: 'Confirmed',
    guestsCount: 1,
    giftUsd: 50,
    wish: 'Congratulations to both of you!',
  },
  {
    id: 'g-4',
    name: 'លោក ហេង សំណាង',
    side: 'Groom',
    status: 'Pending',
    guestsCount: 2,
    giftUsd: 0,
  },
];

interface AppContextValue {
  locale: Locale;
  setLocale: (lang: Locale) => void;
  t: (typeof TRANSLATIONS)['km'];
  buyTemplate: DigitalTemplate | null;
  openBuyModal: (template: DigitalTemplate) => void;
  closeBuyModal: () => void;
  useTemplateFree: (template: DigitalTemplate) => void;
  user: AuthUser | null;
  login: (email: string, name?: string) => void;
  logout: () => void;
  eventConfig: CustomEventConfig;
  updateEventConfig: (patch: Partial<CustomEventConfig>) => void;
  guests: GuestEntry[];
  addGuest: (guest: Omit<GuestEntry, 'id'>) => void;
  removeGuest: (id: string) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [locale, setLocaleState] = useState<Locale>(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('zoroqt_locale') : null;
    return saved === 'en' || saved === 'km' ? saved : 'km';
  });

  const [user, setUser] = useState<AuthUser | null>(() => {
    try {
      const raw = typeof window !== 'undefined' ? localStorage.getItem('zoroqt_user') : null;
      return raw ? (JSON.parse(raw) as AuthUser) : null;
    } catch {
      return null;
    }
  });

  const [eventConfig, setEventConfig] = useState<CustomEventConfig>(() => {
    try {
      const raw = typeof window !== 'undefined' ? localStorage.getItem('zoroqt_event') : null;
      if (!raw) return DEFAULT_EVENT;
      const parsed = JSON.parse(raw);
      // Ensure templateUuid always matches templateName if migrated from earlier state
      if (!parsed.templateUuid && parsed.templateName) {
        const match = DIGITAL_TEMPLATES.find((t) => t.name === parsed.templateName);
        if (match) parsed.templateUuid = match.uuid;
      }
      return { ...DEFAULT_EVENT, ...parsed };
    } catch {
      return DEFAULT_EVENT;
    }
  });

  const [guests, setGuests] = useState<GuestEntry[]>(() => {
    try {
      const raw = typeof window !== 'undefined' ? localStorage.getItem('zoroqt_guests') : null;
      return raw ? (JSON.parse(raw) as GuestEntry[]) : DEFAULT_GUESTS;
    } catch {
      return DEFAULT_GUESTS;
    }
  });

  const [buyTemplate, setBuyTemplate] = useState<DigitalTemplate | null>(null);

  const setLocale = (lang: Locale) => {
    setLocaleState(lang);
    try {
      localStorage.setItem('zoroqt_locale', lang);
    } catch {
      // ignore
    }
  };

  const login = (email: string, name?: string) => {
    const derivedName =
      name ||
      email
        .split('@')[0]
        .replace(/[._-]+/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase()) ||
      'Zoroqt Studio';
    const nextUser: AuthUser = {
      name: derivedName,
      email,
      role: 'Owner',
    };
    setUser(nextUser);
    try {
      localStorage.setItem('zoroqt_user', JSON.stringify(nextUser));
    } catch {
      // ignore
    }
  };

  const logout = () => {
    setUser(null);
    try {
      localStorage.removeItem('zoroqt_user');
    } catch {
      // ignore
    }
  };

  const updateEventConfig = (patch: Partial<CustomEventConfig>) => {
    setEventConfig((prev) => {
      const next = { ...prev, ...patch };
      if (patch.templateUuid && !patch.templateName) {
        const found = DIGITAL_TEMPLATES.find((t) => t.uuid === patch.templateUuid);
        if (found) next.templateName = found.name;
      } else if (patch.templateName && !patch.templateUuid) {
        const found = DIGITAL_TEMPLATES.find((t) => t.name === patch.templateName);
        if (found) next.templateUuid = found.uuid;
      }
      try {
        localStorage.setItem('zoroqt_event', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const useTemplateFree = (tmpl: DigitalTemplate) => {
    updateEventConfig({ templateUuid: tmpl.uuid, templateName: tmpl.name });
    if (!user) {
      login('creator@zoroqte-invitation.com', 'Zoroqt Studio');
    }
    setBuyTemplate(null);
  };

  const addGuest = (guest: Omit<GuestEntry, 'id'>) => {
    setGuests((prev) => {
      const next = [{ ...guest, id: `g-${Date.now()}` }, ...prev];
      try {
        localStorage.setItem('zoroqt_guests', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const removeGuest = (id: string) => {
    setGuests((prev) => {
      const next = prev.filter((g) => g.id !== id);
      try {
        localStorage.setItem('zoroqt_guests', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <AppContext.Provider
      value={{
        locale,
        setLocale,
        t: TRANSLATIONS[locale],
        buyTemplate,
        openBuyModal: (tmpl) => setBuyTemplate(tmpl),
        closeBuyModal: () => setBuyTemplate(null),
        useTemplateFree,
        user,
        login,
        logout,
        eventConfig,
        updateEventConfig,
        guests,
        addGuest,
        removeGuest,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
