import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  Check,
  Clock,
  Gift,
  List,
  MapPin,
  Music,
  QrCode,
  Send,
  Sparkles,
  VolumeX,
} from 'lucide-react';
import { CustomEventConfig, decodeSharePayload, useApp } from '../context/AppContext';
import { DIGITAL_TEMPLATES } from '../data/catalog';
import { CrestMotif, TemplateTheme, resolveTemplateAndTheme } from '../data/templateThemes';

const KHMER_DIGITS = ['០', '១', '២', '៣', '៤', '៥', '៦', '៧', '៨', '៩'];
function toKhmerNum(n: number | string): string {
  return String(n)
    .split('')
    .map((ch) => (ch >= '0' && ch <= '9' ? KHMER_DIGITS[Number(ch)] : ch))
    .join('');
}

const DEC_2026_OFFSET = 2;
const DEC_2026_DAYS = Array.from({ length: 31 }, (_, i) => i + 1);
const KH_WEEKDAYS = ['អា', 'ចន', 'អង', 'ពុ', 'ព្រ', 'សុ', 'សៅ'];

/**
 * Motif-specific SVG crest & architectural illustration so every template series
 * (PHKA, BORAN, ROYAL, SIGNATURE) renders distinct visual ornaments.
 */
const MotifCrestSvg: React.FC<{ motif: CrestMotif; accent: string }> = ({ motif, accent }) => {
  switch (motif) {
    case 'crown':
      return (
        <svg viewBox="0 0 120 44" className="mx-auto h-9 w-auto" fill="none">
          <path
            d="M16 34 L24 14 L43 25 L60 8 L77 25 L96 14 L104 34 Z"
            stroke={accent}
            strokeWidth="2.2"
            fill={accent}
            fillOpacity="0.18"
          />
          <circle cx="60" cy="6" r="3" fill={accent} />
          <circle cx="24" cy="12" r="2.5" fill={accent} />
          <circle cx="96" cy="12" r="2.5" fill={accent} />
          <line x1="14" y1="38" x2="106" y2="38" stroke={accent} strokeWidth="2" />
        </svg>
      );
    case 'angkor':
      return (
        <svg viewBox="0 0 150 48" className="mx-auto h-10 w-auto" fill="none">
          <path
            d="M18 42 H132 M32 42 V28 L39 18 L46 28 V42 M54 42 V24 L61 14 L68 24 V42 M68 42 V18 L75 5 L82 18 V42 M82 42 V24 L89 14 L96 24 V42 M104 42 V28 L111 18 L118 28 V42"
            stroke={accent}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'pkachan':
    case 'chantrea':
    case 'khmer-silk':
      return (
        <svg viewBox="0 0 120 48" className="mx-auto h-10 w-auto" fill="none">
          <g stroke={accent} strokeWidth="1.7">
            <path d="M60 4 L74 24 L60 44 L46 24 Z" fill={accent} fillOpacity="0.16" />
            <path d="M36 24 L60 12 L84 24 L60 36 Z" />
            <circle cx="60" cy="24" r="5" fill={accent} />
            <path d="M12 24 H32 M88 24 H108" strokeDasharray="3 3" />
          </g>
        </svg>
      );
    case 'engagement':
    case 'royal-rings':
      return (
        <svg viewBox="0 0 120 44" className="mx-auto h-9 w-auto" fill="none">
          <circle cx="50" cy="24" r="12" stroke={accent} strokeWidth="2.2" />
          <circle cx="70" cy="24" r="12" stroke={accent} strokeWidth="2.2" />
          <path d="M46 12 L50 6 L54 12 Z" fill={accent} />
          <path d="M20 24 H33 M87 24 H100" stroke={accent} strokeWidth="1.4" />
        </svg>
      );
    case 'housewarming':
      return (
        <svg viewBox="0 0 120 46" className="mx-auto h-10 w-auto" fill="none">
          <path
            d="M24 24 L60 6 L96 24 M34 20 V40 H86 V20"
            stroke={accent}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <rect x="53" y="27" width="14" height="13" stroke={accent} strokeWidth="1.7" />
        </svg>
      );
    case 'chandelier':
    case 'starry':
      return (
        <svg viewBox="0 0 120 42" className="mx-auto h-9 w-auto" fill="none">
          <path d="M60 2 V18 M40 16 C40 26 80 26 80 16" stroke={accent} strokeWidth="1.7" />
          <circle cx="60" cy="26" r="4" fill={accent} />
          <circle cx="38" cy="16" r="2.5" fill={accent} />
          <circle cx="82" cy="16" r="2.5" fill={accent} />
          <path d="M22 10 L24 14 L28 16 L24 18 L22 22 L20 18 L16 16 L20 14 Z" fill={accent} />
          <path d="M98 10 L100 14 L104 16 L100 18 L98 22 L96 18 L92 16 L96 14 Z" fill={accent} />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 140 36" className="mx-auto h-8 w-auto" fill="none">
          <path
            d="M16 18 C36 18 46 6 70 6 C94 6 104 18 124 18 C104 18 94 30 70 30 C46 30 36 18 16 18 Z"
            stroke={accent}
            strokeWidth="1.6"
            fill={accent}
            fillOpacity="0.12"
          />
          <circle cx="70" cy="18" r="4" fill={accent} />
        </svg>
      );
  }
};

const BottomFooterArtwork: React.FC<{ motif: CrestMotif; accent: string }> = ({
  motif,
  accent,
}) => {
  if (motif === 'fountain') {
    return (
      <svg viewBox="0 0 320 76" className="mt-3 w-[84%] opacity-85" fill="none">
        <ellipse cx="160" cy="64" rx="92" ry="10" stroke={accent} strokeWidth="1.6" fill={accent} fillOpacity="0.12" />
        <ellipse cx="160" cy="44" rx="54" ry="7" stroke={accent} strokeWidth="1.5" fill={accent} fillOpacity="0.16" />
        <ellipse cx="160" cy="27" rx="28" ry="5" stroke={accent} strokeWidth="1.4" />
        <path d="M160 8 V62 M145 27 C134 36 130 50 128 62 M175 27 C186 36 190 50 192 62" stroke={accent} strokeWidth="1.4" />
      </svg>
    );
  }
  if (motif === 'angkor' || motif === 'pkachan' || motif === 'kbarch' || motif === 'khmer-silk') {
    return (
      <svg viewBox="0 0 320 64" className="mt-3 w-[86%] opacity-85" fill="none">
        <path
          d="M20 52 H300 M60 52 C80 28 110 28 130 52 M130 52 C145 16 175 16 190 52 M190 52 C210 28 240 28 260 52"
          stroke={accent}
          strokeWidth="1.7"
        />
        <circle cx="160" cy="18" r="4.5" fill={accent} />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 320 74" className="mt-3 w-[85%] opacity-85" fill="none">
      <path d="M115 26 L136 6 H184 L205 26 Z" stroke={accent} strokeWidth="1.4" fill={accent} fillOpacity="0.14" />
      <rect x="92" y="26" width="136" height="42" stroke={accent} strokeWidth="1.4" fill={accent} fillOpacity="0.08" />
      <path d="M146 68 V40 C146 33 174 33 174 40 V68" stroke={accent} strokeWidth="1.3" />
      <line x1="118" y1="26" x2="118" y2="68" stroke={accent} strokeWidth="1.1" />
      <line x1="202" y1="26" x2="202" y2="68" stroke={accent} strokeWidth="1.1" />
    </svg>
  );
};

function getCeremonyLabels(type: TemplateTheme['ceremonyType']) {
  if (type === 'engagement') {
    return {
      mainTitle: 'សិរីមង្គលពិធីភ្ជាប់ពាក្យ',
      inviteBody:
        'ឯកឧត្តម ឧកញ៉ា លោកជំទាវ លោក លោកស្រី អ្នកនាង កញ្ញា និងប្រិយមិត្ត អញ្ជើញចូលរួមជាអធិបតី និងជាភ្ញៀវកិត្តិយស ដើម្បីប្រសិទ្ធិពរជ័យសិរីសួស្ដីក្នុង ពិធីភ្ជាប់ពាក្យ កូនប្រុស កូនស្រី របស់យើងខ្ញុំ',
      leftRole: 'គូដណ្តឹងប្រុសនាម',
      centerJoin: 'ភ្ជាប់ពាក្យនឹង',
      rightRole: 'គូដណ្តឹងស្រីនាម',
      schedule: [
        { time: '០៧:៣០ ព្រឹក', title: 'ជួបជុំភ្ញៀវកិត្តិយស និងចាស់ទុំទាំងសងខាង' },
        { time: '០៨:៣០ ព្រឹក', title: 'ពិធីហែជំនូន និងបំពាក់ចិញ្ចៀនភ្ជាប់ពាក្យ' },
        { time: '១១:០០ ព្រឹក', title: 'អញ្ជើញភ្ញៀវកិត្តិយសពិសាភោជនាហារ' },
      ],
    };
  }
  if (type === 'housewarming') {
    return {
      mainTitle: 'សិរីមង្គលពិធីឡើងគេហដ្ឋានថ្មី',
      inviteBody:
        'ឯកឧត្តម ឧកញ៉ា លោកជំទាវ លោក លោកស្រី អ្នកនាង កញ្ញា និងញាតិមិត្តជិតឆ្ងាយ អញ្ជើញចូលរួមជាភ្ញៀវកិត្តិយស ដើម្បីប្រសិទ្ធិពរជ័យសិរីមង្គលក្នុង ពិធីឡើងគេហដ្ឋានថ្មី របស់យើងខ្ញុំ',
      leftRole: 'ម្ចាស់គេហដ្ឋាន',
      centerJoin: 'និង',
      rightRole: 'ម្ចាស់គេហដ្ឋាន',
      schedule: [
        { time: '០៧:០០ ព្រឹក', title: 'ពិធីក្រុងពាលី សុំម្ចាស់ទឹកម្ចាស់ដី' },
        { time: '០៩:០០ ព្រឹក', title: 'និមន្តព្រះសង្ឃចម្រើនព្រះបរិត្ត និងប្រោះព្រំ' },
        { time: '០៥:០០ ល្ងាច', title: 'ពិសាភោជនាហារជួបជុំភ្ញៀវកិត្តិយសដោយមេត្រីភាព' },
      ],
    };
  }
  return {
    mainTitle: 'សិរីមង្គលអាពាហ៍ពិពាហ៍',
    inviteBody:
      'ឯកឧត្តម ឧកញ៉ា លោកជំទាវ លោក លោកស្រី អ្នកនាង កញ្ញា និងប្រិយមិត្ត អញ្ជើញចូលរួមជាអធិបតី និងជាភ្ញៀវកិត្តិយស ដើម្បីប្រសិទ្ធិពរជ័យសិរីសួស្ដីជ័យមង្គលក្នុង ពិធីរៀបអាពាហ៍ពិពាហ៍ កូនប្រុស កូនស្រី របស់ខ្ញុំ',
    leftRole: 'កូនប្រុសនាម',
    centerJoin: 'ជាគូនឹង',
    rightRole: 'កូនស្រីនាម',
    schedule: [
      { time: '០៦:៣០ ព្រឹក', title: 'ពិធីហែជំនូន (កំណត់) និងពិធីសែនព្រេន' },
      { time: '០៩:០០ ព្រឹក', title: 'ពិធីបំពាក់ចិញ្ចៀន កាត់សក់បង្កក់សិរី និងសំពះផ្ទឹម' },
      { time: '០៥:០០ ល្ងាច', title: 'អញ្ជើញភ្ញៀវកិត្តិយសពិសាភោជនាហារពេលល្ងាច' },
    ],
  };
}

export const HeroPreviewCard: React.FC<{
  embedded?: boolean;
  templateOverride?: string;
}> = ({ embedded = false, templateOverride }) => {
  const { eventConfig } = useApp();
  const [searchParams] = useSearchParams();

  // Decode shared URL payload (?d=...) if opened by a guest on another device
  const sharedData = useMemo(
    () => (!embedded ? decodeSharePayload(searchParams.get('d')) : null),
    [embedded, searchParams]
  );

  const mergedEvent: CustomEventConfig = useMemo(
    () => ({
      ...eventConfig,
      ...(sharedData || {}),
    }),
    [eventConfig, sharedData]
  );

  const activeTemplateKey =
    templateOverride ||
    (!embedded ? searchParams.get('template') : null) ||
    mergedEvent.templateUuid ||
    mergedEvent.templateName;

  const { template, theme } = useMemo(
    () => resolveTemplateAndTheme(activeTemplateKey),
    [activeTemplateKey]
  );

  const ceremony = useMemo(() => getCeremonyLabels(theme.ceremonyType), [theme.ceremonyType]);
  const guestLabel = (!embedded && searchParams.get('guest')) || 'ភ្ញៀវកិត្តិយស';

  const [opened, setOpened] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [rsvpSent, setRsvpSent] = useState(false);
  const [guestName, setGuestName] = useState('');
  const [guestWish, setGuestWish] = useState('');
  const [countdown, setCountdown] = useState({ days: 1, hours: 17, mins: 41, secs: 50 });

  const containerRef = useRef<HTMLDivElement>(null);
  const audioTimerRef = useRef<number | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    const target = new Date('2026-12-12T17:00:00+07:00').getTime();
    const tick = () => {
      const diff = Math.max(0, target - Date.now());
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);
      setCountdown({ days, hours, mins, secs });
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (!musicOn) {
      if (audioTimerRef.current) window.clearInterval(audioTimerRef.current);
      return;
    }
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 659.25];
    let idx = 0;
    const playNote = () => {
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!audioCtxRef.current) audioCtxRef.current = new AudioCtx();
        const ctx = audioCtxRef.current;
        if (ctx.state === 'suspended') ctx.resume();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = notes[idx % notes.length];
        gain.gain.setValueAtTime(0.001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.035, ctx.currentTime + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0008, ctx.currentTime + 1.1);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 1.15);
        idx++;
      } catch {
        // ignore browser audio restriction
      }
    };
    playNote();
    audioTimerRef.current = window.setInterval(playNote, 1100);
    return () => {
      if (audioTimerRef.current) window.clearInterval(audioTimerRef.current);
    };
  }, [musicOn]);

  const handleDownloadIcs = () => {
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Zoroqt//Digital E-Invitation//KM',
      'BEGIN:VEVENT',
      `SUMMARY:${ceremony.mainTitle} ${mergedEvent.groomName} & ${mergedEvent.brideName}`,
      'DTSTART:20261212T100000Z',
      'DTEND:20261212T150000Z',
      `LOCATION:${mergedEvent.venueText}`,
      `DESCRIPTION:Zoroqt Digital E-Invitation (${template.name})`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `zoroqt-${template.name.toLowerCase()}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const scrollToInside = (id: string) => {
    setMenuOpen(false);
    const el = containerRef.current?.querySelector(`#${id}`);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const groomParentsLines = mergedEvent.groomParents.split('&').map((s) => s.trim());
  const brideParentsLines = mergedEvent.brideParents.split('&').map((s) => s.trim());

  return (
    <div
      ref={containerRef}
      data-template-uuid={template.uuid}
      data-template-name={template.name}
      className={`relative w-full overflow-x-hidden overflow-y-auto select-none ${
        embedded ? 'h-full text-[11.5px]' : 'mx-auto min-h-screen max-w-[440px] shadow-2xl'
      }`}
      style={{
        background: theme.bgGradient,
        color: theme.primaryText,
        scrollbarWidth: 'none',
      }}
    >
      {/* Subtle Blended Template Cover Artwork Backdrop */}
      <img
        src={template.thumbnailUrl}
        alt=""
        referrerPolicy="no-referrer"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover blur-[1.5px] transition-opacity duration-500"
        style={{ opacity: theme.coverBackdropOpacity }}
      />

      {/* Double Ornamental Frame Border */}
      <div
        className="pointer-events-none absolute inset-2.5 rounded-[26px] border"
        style={{ borderColor: theme.surfaceBorder }}
      />

      {/* Floating Ambient Sparkles / Petals */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {[
          { top: '12%', left: '14%', delay: '0s' },
          { top: '24%', left: '84%', delay: '1.1s' },
          { top: '52%', left: '10%', delay: '0.6s' },
          { top: '68%', left: '88%', delay: '1.8s' },
          { top: '84%', left: '20%', delay: '2.3s' },
        ].map((p, idx) => (
          <span
            key={idx}
            className="animate-sparkle absolute text-xs"
            style={{
              top: p.top,
              left: p.left,
              animationDelay: p.delay,
              color: theme.particleColor,
            }}
          >
            ✦
          </span>
        ))}
      </div>

      <div className="relative min-h-full w-full">
        {!opened ? (
          /* CLOSED ENVELOPE COVER — Uniquely styled per TemplateTheme */
          <div
            className={`relative z-10 flex flex-col items-center justify-between px-5 text-center ${
              embedded ? 'min-h-[620px] pt-10 pb-6' : 'min-h-screen pt-14 pb-10'
            }`}
          >
            {/* Top Template Badge + Motif Crest + Monogram */}
            <div className="mt-1 flex flex-col items-center">
              <span
                className="mb-2 rounded-full border px-2.5 py-0.5 text-[9.5px] font-semibold tracking-wider uppercase"
                style={{
                  borderColor: theme.surfaceBorder,
                  backgroundColor: theme.surfaceBg,
                  color: theme.accentColor,
                }}
              >
                {template.name.replace(/_/g, ' ')}
              </span>

              <MotifCrestSvg motif={theme.motif} accent={theme.accentColor} />

              <div
                className="mt-1 flex flex-col items-center leading-none"
                style={{ color: theme.accentColor }}
              >
                <span
                  style={{ fontFamily: "'Great Vibes', 'Cormorant Garamond', serif" }}
                  className={embedded ? 'text-[40px]' : 'text-[54px]'}
                >
                  {mergedEvent.monogramInitial || 'S'}
                </span>
                <span
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  className="-my-1 text-sm italic opacity-85"
                >
                  &amp;
                </span>
                <span
                  style={{ fontFamily: "'Great Vibes', 'Cormorant Garamond', serif" }}
                  className={embedded ? 'text-[40px]' : 'text-[54px]'}
                >
                  {mergedEvent.monogramSecond || 'V'}
                </span>
              </div>
            </div>

            {/* Ceremony Heading & Honored Guest Plaque */}
            <div className="my-auto flex w-full flex-col items-center">
              <h1
                style={{ fontFamily: 'var(--font-khmer-title)', color: theme.primaryText }}
                className={`tracking-wide ${embedded ? 'text-[15px]' : 'text-[19px]'}`}
              >
                {ceremony.mainTitle}
              </h1>
              <p
                style={{ fontFamily: 'var(--font-khmer-title)', color: theme.accentColor }}
                className={`mt-2 ${embedded ? 'text-[10.5px]' : 'text-[12.5px]'}`}
              >
                សូមគោរពអញ្ជើញ
              </p>

              {/* Ornate Guest Name Plaque */}
              <div
                className="relative mt-3 w-[90%] rounded-xl border-2 px-4 py-2.5 shadow-sm backdrop-blur-xs"
                style={{
                  backgroundColor: theme.plaqueBg,
                  borderColor: theme.plaqueBorder,
                }}
              >
                <div
                  className="pointer-events-none absolute inset-0.5 rounded-lg border border-dashed opacity-60"
                  style={{ borderColor: theme.plaqueBorder }}
                />
                <span
                  style={{
                    fontFamily: 'var(--font-khmer-title)',
                    color: theme.isDark && theme.name === 'PHKA_Violet' ? '#4a3510' : theme.primaryText,
                  }}
                  className={`relative block ${embedded ? 'text-[12px]' : 'text-[14.5px]'}`}
                >
                  {guestLabel}
                </span>
              </div>

              <p
                className={`mt-3.5 font-bold ${embedded ? 'text-[11px]' : 'text-[13px]'}`}
                style={{ color: theme.primaryText }}
              >
                {mergedEvent.dateText}
              </p>
              <p
                className={`mt-1.5 max-w-[270px] leading-relaxed font-medium ${
                  embedded ? 'text-[9.8px]' : 'text-[11.8px]'
                }`}
                style={{ color: theme.secondaryText }}
              >
                {mergedEvent.venueText}
              </p>
            </div>

            {/* Open Invitation Button + Motif Footer Illustration */}
            <div className="relative z-10 mt-3 flex w-full flex-col items-center">
              <button
                type="button"
                onClick={() => setOpened(true)}
                style={{
                  background: theme.buttonGradient,
                  color: theme.buttonText,
                  borderColor: theme.plaqueBorder,
                }}
                className={`cursor-pointer rounded-full border font-bold shadow-lg transition hover:scale-[1.03] active:scale-95 ${
                  embedded ? 'px-5 py-2 text-[11px]' : 'px-7 py-2.5 text-[13px]'
                }`}
              >
                ✦ សូមចុចបើកសំបុត្រ ✦
              </button>

              <BottomFooterArtwork motif={theme.motif} accent={theme.accentColor} />
            </div>
          </div>
        ) : (
          /* OPENED FULL DIGITAL INVITATION */
          <div className={`relative z-10 px-5 ${embedded ? 'pt-10 pb-14' : 'pt-12 pb-16'}`}>
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => setOpened(false)}
                style={{
                  backgroundColor: theme.surfaceBg,
                  color: theme.primaryText,
                  borderColor: theme.surfaceBorder,
                }}
                className="cursor-pointer rounded-full border px-3 py-1 text-[10.5px] font-semibold shadow-xs backdrop-blur-xs transition"
              >
                ← ក្របសំបុត្រ
              </button>
              <span
                className="animate-sparkle text-[11px] font-semibold"
                style={{ color: theme.accentColor }}
              >
                ✦ {template.name.replace(/_/g, ' ')} ✦
              </span>
            </div>

            {/* Section 1: Formal Khmer Ceremony Invitation */}
            <section
              id="inv-main"
              className="mt-3 rounded-2xl border p-4 text-center backdrop-blur-xs"
              style={{
                backgroundColor: theme.surfaceBg,
                borderColor: theme.surfaceBorder,
              }}
            >
              <MotifCrestSvg motif={theme.motif} accent={theme.accentColor} />

              <div
                className="mt-1 flex items-center justify-center gap-2 leading-none"
                style={{ color: theme.accentColor }}
              >
                <span
                  style={{ fontFamily: "'Great Vibes', 'Cormorant Garamond', serif" }}
                  className={embedded ? 'text-[32px]' : 'text-[40px]'}
                >
                  {mergedEvent.monogramInitial || 'S'}
                </span>
                <span className="font-serif text-sm italic">&amp;</span>
                <span
                  style={{ fontFamily: "'Great Vibes', 'Cormorant Garamond', serif" }}
                  className={embedded ? 'text-[32px]' : 'text-[40px]'}
                >
                  {mergedEvent.monogramSecond || 'V'}
                </span>
              </div>

              <h2
                style={{ fontFamily: 'var(--font-khmer-title)', color: theme.primaryText }}
                className={`mt-2 ${embedded ? 'text-[14px]' : 'text-[17.5px]'}`}
              >
                {ceremony.mainTitle}
              </h2>

              {/* Parents Grid (shown for Wedding & Engagement) */}
              {theme.ceremonyType !== 'housewarming' && (
                <div
                  className="mt-3 grid grid-cols-2 gap-2 text-[11px] font-bold"
                  style={{ color: theme.primaryText }}
                >
                  <div className="space-y-0.5">
                    {groomParentsLines.map((line, i) => (
                      <div key={i}>{line}</div>
                    ))}
                  </div>
                  <div className="space-y-0.5">
                    {brideParentsLines.map((line, i) => (
                      <div key={i}>{line}</div>
                    ))}
                  </div>
                </div>
              )}

              <p
                style={{ fontFamily: 'var(--font-khmer-title)', color: theme.accentColor }}
                className="mt-3.5 text-[11.5px]"
              >
                សូមគោរពអញ្ជើញ
              </p>

              <p className="mt-2 leading-[1.75]" style={{ color: theme.secondaryText }}>
                {ceremony.inviteBody}
              </p>

              {/* Honorees (Bride & Groom / Fiancés / Homeowners) */}
              <div className="mt-4 grid grid-cols-3 items-center gap-1">
                <div>
                  <div className="text-[10px]" style={{ color: theme.secondaryText }}>
                    {ceremony.leftRole}
                  </div>
                  <div
                    style={{ fontFamily: 'var(--font-khmer-title)', color: theme.accentColor }}
                    className={`mt-1 ${embedded ? 'text-[11.5px]' : 'text-[13.5px]'}`}
                  >
                    {mergedEvent.groomName}
                  </div>
                </div>
                <div className="text-[10.5px] font-bold" style={{ color: theme.accentColor }}>
                  {ceremony.centerJoin}
                </div>
                <div>
                  <div className="text-[10px]" style={{ color: theme.secondaryText }}>
                    {ceremony.rightRole}
                  </div>
                  <div
                    style={{ fontFamily: 'var(--font-khmer-title)', color: theme.accentColor }}
                    className={`mt-1 ${embedded ? 'text-[11.5px]' : 'text-[13.5px]'}`}
                  >
                    {mergedEvent.brideName}
                  </div>
                </div>
              </div>

              <div className="mt-4 space-y-1" style={{ color: theme.primaryText }}>
                <p className="font-semibold">ដែលនឹងប្រព្រឹត្តទៅនៅ {mergedEvent.dateText}</p>
                <p className="text-[10.5px] opacity-85" style={{ color: theme.secondaryText }}>
                  {mergedEvent.buddhistDateText}
                </p>
                <p className="text-[10.5px]">{mergedEvent.venueText}</p>
                <p className="pt-1 text-[10.5px] font-semibold">ដោយមេត្រីភាព។ សូមអរគុណ!</p>
              </div>
            </section>

            {/* Section 2: Ceremony Program Schedule */}
            <section
              id="inv-schedule"
              className="mt-4 rounded-2xl border p-4 backdrop-blur-xs"
              style={{
                backgroundColor: theme.surfaceBg,
                borderColor: theme.surfaceBorder,
              }}
            >
              <div
                style={{ fontFamily: 'var(--font-khmer-title)', color: theme.accentColor }}
                className="text-center text-xs"
              >
                កម្មវិធីសិរីមង្គល
              </div>
              <div className="mt-3 space-y-2.5">
                {ceremony.schedule.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 rounded-xl border px-3 py-2"
                    style={{ borderColor: theme.surfaceBorder }}
                  >
                    <Clock
                      className="mt-0.5 size-3.5 shrink-0"
                      style={{ color: theme.accentColor }}
                    />
                    <div>
                      <div className="text-[10.5px] font-bold" style={{ color: theme.accentColor }}>
                        {item.time}
                      </div>
                      <div className="text-[11px]" style={{ color: theme.primaryText }}>
                        {item.title}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 3: Live Countdown & Calendar */}
            <section
              id="inv-calendar"
              className="mt-4 rounded-2xl border p-4 text-center backdrop-blur-xs"
              style={{
                backgroundColor: theme.surfaceBg,
                borderColor: theme.surfaceBorder,
              }}
            >
              <div className="grid grid-cols-4 gap-2">
                {[
                  { val: countdown.days, label: 'ថ្ងៃ' },
                  { val: countdown.hours, label: 'ម៉ោង' },
                  { val: countdown.mins, label: 'នាទី' },
                  { val: countdown.secs, label: 'វិនាទី' },
                ].map((box) => (
                  <div
                    key={box.label}
                    className="rounded-xl border py-2"
                    style={{ borderColor: theme.surfaceBorder }}
                  >
                    <div className="text-base font-bold" style={{ color: theme.accentColor }}>
                      {toKhmerNum(String(box.val).padStart(2, '0'))}
                    </div>
                    <div className="text-[10px]" style={{ color: theme.secondaryText }}>
                      {box.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4">
                <div
                  style={{ fontFamily: 'var(--font-khmer-title)', color: theme.accentColor }}
                  className="text-xs"
                >
                  ប្រតិទិន · ខែធ្នូ ឆ្នាំ២០២៦
                </div>
                <div
                  className="mt-2.5 grid grid-cols-7 gap-1 text-[10px] font-bold"
                  style={{ color: theme.accentColor }}
                >
                  {KH_WEEKDAYS.map((d) => (
                    <div key={d}>{d}</div>
                  ))}
                </div>
                <div className="mt-1.5 grid grid-cols-7 gap-1 text-[10.5px]">
                  {Array.from({ length: DEC_2026_OFFSET }).map((_, i) => (
                    <div key={`empty-${i}`} />
                  ))}
                  {DEC_2026_DAYS.map((day) => {
                    const isEventDay = day === 12;
                    return (
                      <div
                        key={day}
                        style={
                          isEventDay
                            ? {
                                background: theme.buttonGradient,
                                color: theme.buttonText,
                              }
                            : { color: theme.primaryText }
                        }
                        className={`flex h-6 items-center justify-center rounded-full ${
                          isEventDay ? 'font-bold shadow-xs' : ''
                        }`}
                      >
                        {toKhmerNum(day)}
                      </div>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={handleDownloadIcs}
                  style={{
                    background: theme.buttonGradient,
                    color: theme.buttonText,
                    borderColor: theme.plaqueBorder,
                  }}
                  className="mt-3.5 inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-1.5 text-[11px] font-bold transition hover:opacity-95"
                >
                  <Calendar className="size-3.5" />
                  <span>ទាញយកប្រតិទិន</span>
                </button>
              </div>
            </section>

            {/* Section 4: Digital Gift QR (ចំណងដៃ ABA KHQR) */}
            <section
              id="inv-gift"
              className="mt-4 rounded-2xl border p-4 text-center backdrop-blur-xs"
              style={{
                backgroundColor: theme.surfaceBg,
                borderColor: theme.surfaceBorder,
              }}
            >
              <div
                className="inline-flex items-center gap-1.5 text-xs font-bold"
                style={{ color: theme.accentColor }}
              >
                <Gift className="size-3.5" />
                <span>ចំណងដៃអាពាហ៍ពិពាហ៍ (ABA KHQR)</span>
              </div>
              <div className="mx-auto mt-2.5 flex w-fit flex-col items-center rounded-2xl border border-[#e5dccf] bg-white p-3 text-[#2d241b] shadow-xs">
                <QrCode className="size-24 text-[#1f1a15]" strokeWidth={1.4} />
                <div className="mt-1.5 text-[10.5px] font-extrabold tracking-wide">
                  {mergedEvent.abaAccountName}
                </div>
                <div className="text-[10px] text-[#786c61]">ABA: {mergedEvent.abaAccountNumber}</div>
              </div>
            </section>

            {/* Section 5: Location & Interactive RSVP */}
            <section
              id="inv-rsvp"
              className="mt-4 rounded-2xl border p-4 backdrop-blur-xs"
              style={{
                backgroundColor: theme.surfaceBg,
                borderColor: theme.surfaceBorder,
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className="inline-flex items-center gap-1 text-xs font-bold"
                  style={{ color: theme.accentColor }}
                >
                  <MapPin className="size-3.5 shrink-0" /> ទីតាំងកម្មវិធី (Google Maps)
                </span>
                <a
                  href={mergedEvent.mapUrl || 'https://maps.google.com/?q=Siem+Reap+Road+60'}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    background: theme.buttonGradient,
                    color: theme.buttonText,
                  }}
                  className="shrink-0 rounded-full px-3 py-1 text-[10px] font-bold shadow-2xs"
                >
                  បើកផែនទី
                </a>
              </div>

              <div
                className="mt-3 border-t pt-3"
                style={{ borderColor: theme.surfaceBorder }}
              >
                <div
                  className="text-center text-xs font-bold"
                  style={{ color: theme.accentColor }}
                >
                  បញ្ជាក់វត្តមាន &amp; ជូនពរ (RSVP)
                </div>
                {rsvpSent ? (
                  <div className="mt-2 flex items-center justify-center gap-1.5 rounded-xl bg-emerald-500/20 py-2.5 text-xs font-semibold text-emerald-500">
                    <Check className="size-4" /> សូមអរគុណសម្រាប់ការជូនពរ!
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (guestName.trim()) setRsvpSent(true);
                    }}
                    className="mt-2 space-y-2"
                  >
                    <input
                      type="text"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="ឈ្មោះភ្ញៀវកិត្តិយស..."
                      className="h-8 w-full rounded-lg border border-[#dfd2b7] bg-white/95 px-2.5 text-[11px] text-[#2f251b] focus:outline-none"
                    />
                    <input
                      type="text"
                      value={guestWish}
                      onChange={(e) => setGuestWish(e.target.value)}
                      placeholder="ពាក្យជូនពរ..."
                      className="h-8 w-full rounded-lg border border-[#dfd2b7] bg-white/95 px-2.5 text-[11px] text-[#2f251b] focus:outline-none"
                    />
                    <button
                      type="submit"
                      style={{
                        background: theme.buttonGradient,
                        color: theme.buttonText,
                      }}
                      className="inline-flex h-8 w-full cursor-pointer items-center justify-center gap-1 rounded-lg text-[11px] font-bold transition hover:opacity-95"
                    >
                      <Send className="size-3" /> ផ្ញើការបញ្ជាក់វត្តមាន
                    </button>
                  </form>
                )}
              </div>
            </section>

            {/* Zoroqt Credit Footer */}
            <div
              className="mt-6 text-center text-[10.5px] font-medium opacity-85"
              style={{ color: theme.secondaryText }}
            >
              រចនាដោយ <span className="font-bold" style={{ color: theme.accentColor }}>Zoroqt</span>
            </div>
          </div>
        )}

        {/* Floating Music & Quick Menu Controls */}
        {opened && (
          <div className="sticky right-3 bottom-3 z-20 ml-auto flex w-fit flex-col items-end gap-2 pr-3 pb-2">
            {menuOpen && (
              <div className="mb-1 flex flex-col gap-1 rounded-2xl border border-[#dfd2b7] bg-[#fbf8f0]/95 p-2 text-[11px] font-semibold text-[#5c421d] shadow-lg backdrop-blur-md">
                <button
                  type="button"
                  onClick={() => scrollToInside('inv-main')}
                  className="cursor-pointer rounded-lg px-2.5 py-1 text-left hover:bg-[#efe5ce]"
                >
                  សំបុត្រអញ្ជើញ
                </button>
                <button
                  type="button"
                  onClick={() => scrollToInside('inv-schedule')}
                  className="cursor-pointer rounded-lg px-2.5 py-1 text-left hover:bg-[#efe5ce]"
                >
                  កម្មវិធីសិរីមង្គល
                </button>
                <button
                  type="button"
                  onClick={() => scrollToInside('inv-calendar')}
                  className="cursor-pointer rounded-lg px-2.5 py-1 text-left hover:bg-[#efe5ce]"
                >
                  ប្រតិទិនកម្មវិធី
                </button>
                <button
                  type="button"
                  onClick={() => scrollToInside('inv-gift')}
                  className="cursor-pointer rounded-lg px-2.5 py-1 text-left hover:bg-[#efe5ce]"
                >
                  ចំណងដៃ (KHQR)
                </button>
                <button
                  type="button"
                  onClick={() => scrollToInside('inv-rsvp')}
                  className="cursor-pointer rounded-lg px-2.5 py-1 text-left hover:bg-[#efe5ce]"
                >
                  បញ្ជាក់វត្តមាន (RSVP)
                </button>
              </div>
            )}
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Menu"
              className="flex size-9 cursor-pointer items-center justify-center rounded-full border border-[#d6c6a5] bg-[#f5efe1]/95 text-[#6c4c21] shadow-md backdrop-blur-xs transition hover:bg-white"
            >
              <List className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => setMusicOn((v) => !v)}
              aria-label={musicOn ? 'Pause music' : 'Play music'}
              className={`flex size-9 cursor-pointer items-center justify-center rounded-full border border-[#d6c6a5] shadow-md backdrop-blur-xs transition ${
                musicOn
                  ? 'bg-[#8d6126] text-white'
                  : 'bg-[#f5efe1]/95 text-[#6c4c21] hover:bg-white'
              }`}
            >
              {musicOn ? <Music className="size-4 animate-pulse" /> : <VolumeX className="size-4" />}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export const HeroPreviewPage: React.FC = () => {
  const { eventConfig, useTemplateFree } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();

  const isGuestShare = Boolean(searchParams.get('d') || searchParams.get('guest'));
  const currentKey = searchParams.get('template') || eventConfig.templateUuid;
  const { template } = resolveTemplateAndTheme(currentKey);

  const handleTemplateSwitch = (uuid: string) => {
    const next = new URLSearchParams(searchParams);
    next.set('template', uuid);
    setSearchParams(next, { replace: true });
  };

  return (
    <div className="min-h-screen bg-[#ded6c6] py-0 sm:py-5">
      {!isGuestShare && (
        <div className="mx-auto mb-3 flex max-w-[440px] flex-wrap items-center justify-between gap-2 px-3 py-2 sm:px-1">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5c4938] hover:text-[#9b7763]"
          >
            <ArrowLeft className="size-3.5" /> Zoroqt Store
          </Link>

          <div className="flex items-center gap-2">
            <select
              aria-label="Select template"
              value={template.uuid}
              onChange={(e) => handleTemplateSwitch(e.target.value)}
              className="h-8 rounded-full border border-[#cbbba5] bg-white px-3 text-xs font-semibold text-[#4a3f35] focus:outline-none"
            >
              {DIGITAL_TEMPLATES.map((tmpl) => (
                <option key={tmpl.uuid} value={tmpl.uuid}>
                  {tmpl.name} (Free)
                </option>
              ))}
            </select>

            <Link
              to="/dashboard"
              onClick={() => useTemplateFree(template)}
              className="inline-flex h-8 items-center gap-1 rounded-full bg-[#5f817d] px-3 text-xs font-semibold text-white hover:bg-[#50706c]"
            >
              <Sparkles className="size-3" /> Edit Free
            </Link>
          </div>
        </div>
      )}

      <div className="overflow-hidden sm:mx-auto sm:max-w-[440px] sm:rounded-[32px]">
        <HeroPreviewCard />
      </div>
    </div>
  );
};
