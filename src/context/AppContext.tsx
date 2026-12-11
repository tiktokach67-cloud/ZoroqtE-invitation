import React, { createContext, useContext, useEffect, useState } from 'react';
import { DigitalTemplate, Locale, TRANSLATIONS } from '../data/catalog';

export interface AuthUser {
  name: string;
  email: string;
  role: 'Owner' | 'Customer';
}

export interface CustomEventConfig {
  groomName: string;
  brideName: string;
  groomParents: string;
  brideParents: string;
  dateText: string;
  buddhistDateText: string;
  venueText: string;
  templateName: string;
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

const DEFAULT_EVENT: CustomEventConfig = {
  groomName: 'សុវណ្ណារា រិទ្ធីពល',
  brideName: 'ចាន់ សុភាវតី',
  groomParents: 'លោក សុវណ្ណ រិទ្ធី & លោកស្រី គឹម សុផល្លី',
  brideParents: 'លោក ចាន់ ដារា & លោកស្រី សេង សុភា',
  dateText: 'ថ្ងៃសៅរ៍ ទី១២ ខែធ្នូ ឆ្នាំ២០២៦',
  buddhistDateText: 'ត្រូវនឹងថ្ងៃ ៥កើត ខែមិគសិរ ឆ្នាំមមី អដ្ឋស័ក ពុទ្ធសករាជ ២៥៧០',
  venueText: 'វេលាម៉ោង ៥:០០ នាទីល្ងាចនៅ សួនអង្គរភោជនីយដ្ឋាន ស្ថិតនៅ ផ្លូវលេខ៦០, សង្កាត់ស្វាយដង្គំ, សៀមរាប',
  templateName: 'PHKA_Blossom',
};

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
      return raw ? { ...DEFAULT_EVENT, ...JSON.parse(raw) } : DEFAULT_EVENT;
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
      'Zoroqt Admin';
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
      try {
        localStorage.setItem('zoroqt_event', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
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

  const useTemplateFree = (tmpl: DigitalTemplate) => {
    updateEventConfig({ templateName: tmpl.name });
    if (!user) {
      login('creator@zoroqte-invitation.com', 'Zoroqt Studio');
    }
    setBuyTemplate(null);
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
