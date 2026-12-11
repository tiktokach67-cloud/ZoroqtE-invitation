import React, { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Check, List, MapPin, Music, Send, VolumeX } from 'lucide-react';
import { useApp } from '../context/AppContext';

const KHMER_DIGITS = ['០', '១', '២', '៣', '៤', '៥', '៦', '៧', '៨', '៩'];
function toKhmerNum(n: number | string): string {
  return String(n)
    .split('')
    .map((ch) => (ch >= '0' && ch <= '9' ? KHMER_DIGITS[Number(ch)] : ch))
    .join('');
}

// Dec 2026 starts on Tuesday (index 2: Sun=0, Mon=1, Tue=2) and has 31 days
const DEC_2026_OFFSET = 2;
const DEC_2026_DAYS = Array.from({ length: 31 }, (_, i) => i + 1);
const KH_WEEKDAYS = ['អា', 'ចន', 'អង', 'ពុ', 'ព្រ', 'សុ', 'សៅ'];

export const HeroPreviewCard: React.FC<{ embedded?: boolean }> = ({ embedded = false }) => {
  const { eventConfig } = useApp();
  const [searchParams] = useSearchParams();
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

  // Live countdown to Saturday Dec 12, 2026 17:00 (+07:00)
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

  // Gentle WebAudio chime loop when music is toggled on
  useEffect(() => {
    if (!musicOn) {
      if (audioTimerRef.current) window.clearInterval(audioTimerRef.current);
      return;
    }
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 659.25];
    let idx = 0;
    const playNote = () => {
      try {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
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
      'SUMMARY:សិរីមង្គលអាពាហ៍ពិពាហ៍ សុវណ្ណារា រិទ្ធីពល & ចាន់ សុភាវតី',
      'DTSTART:20261212T100000Z',
      'DTEND:20261212T150000Z',
      'LOCATION:សួនអង្គរភោជនីយដ្ឋាន ផ្លូវលេខ៦០ សង្កាត់ស្វាយដង្គំ សៀមរាប',
      'DESCRIPTION:Zoroqt Digital E-Invitation',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'zoroqt-wedding-invitation.ics';
    a.click();
    URL.revokeObjectURL(url);
  };

  const scrollToInside = (id: string) => {
    setMenuOpen(false);
    const el = containerRef.current?.querySelector(`#${id}`);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-x-hidden overflow-y-auto bg-[#e8e3d5] text-[#5e4624] select-none ${
        embedded ? 'h-full text-[11.5px]' : 'mx-auto max-w-[440px] min-h-screen shadow-2xl'
      }`}
      style={{ scrollbarWidth: 'none' }}
    >
      {/* Botanical Garden Conservatory Backdrop SVG */}
      <div className="relative min-h-full w-full bg-gradient-to-b from-[#f9f6ec] via-[#e4e5d8] to-[#cdd5c4]">
        {/* Decorative Top Foliage Arch */}
        <svg
          viewBox="0 0 400 230"
          className="pointer-events-none absolute top-0 right-0 left-0 w-full opacity-90"
          fill="none"
        >
          {/* Left Canopy */}
          <circle cx="28" cy="35" r="64" fill="#637448" fillOpacity="0.45" />
          <circle cx="75" cy="18" r="52" fill="#7c8e5b" fillOpacity="0.45" />
          <circle cx="15" cy="95" r="46" fill="#4f5f38" fillOpacity="0.5" />
          <circle cx="52" cy="68" r="38" fill="#8ea06c" fillOpacity="0.42" />
          <circle cx="8" cy="155" r="24" fill="#55663d" fillOpacity="0.6" />
          <circle cx="10" cy="198" r="22" fill="#475632" fillOpacity="0.65" />
          {/* Right Canopy */}
          <circle cx="372" cy="35" r="64" fill="#637448" fillOpacity="0.45" />
          <circle cx="325" cy="18" r="52" fill="#7c8e5b" fillOpacity="0.45" />
          <circle cx="385" cy="95" r="46" fill="#4f5f38" fillOpacity="0.5" />
          <circle cx="348" cy="68" r="38" fill="#8ea06c" fillOpacity="0.42" />
          <circle cx="392" cy="155" r="24" fill="#55663d" fillOpacity="0.6" />
          <circle cx="390" cy="198" r="22" fill="#475632" fillOpacity="0.65" />
        </svg>

        {!opened ? (
          /* CLOSED ENVELOPE COVER (Matches step_59_shot_2_hero_preview_closed.png 1:1) */
          <div
            className={`relative z-10 flex flex-col items-center justify-between px-5 text-center ${
              embedded ? 'min-h-[620px] pt-11 pb-6' : 'min-h-screen pt-14 pb-10'
            }`}
          >
            {/* Monogram S & V */}
            <div className="mt-2 flex flex-col items-center leading-none text-[#8d6126]">
              <span
                style={{ fontFamily: "'Great Vibes', 'Cormorant Garamond', serif" }}
                className={embedded ? 'text-[44px]' : 'text-[58px]'}
              >
                S
              </span>
              <span
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                className="-my-1 text-base italic opacity-80"
              >
                &amp;
              </span>
              <span
                style={{ fontFamily: "'Great Vibes', 'Cormorant Garamond', serif" }}
                className={embedded ? 'text-[44px]' : 'text-[58px]'}
              >
                V
              </span>
            </div>

            {/* Wedding Title & Guest Plaque */}
            <div className="my-auto flex w-full flex-col items-center">
              <h1
                style={{ fontFamily: 'var(--font-khmer-title)' }}
                className={`tracking-wide text-[#7c5624] ${
                  embedded ? 'text-[15.5px]' : 'text-[20px]'
                }`}
              >
                សិរីមង្គលអាពាហ៍ពិពាហ៍
              </h1>
              <p
                style={{ fontFamily: 'var(--font-khmer-title)' }}
                className={`mt-2.5 text-[#8a622d] ${embedded ? 'text-[10.5px]' : 'text-[13px]'}`}
              >
                សូមគោរពអញ្ជើញ
              </p>

              {/* Ornate Khmer Gold Plaque */}
              <div className="relative mt-3 w-[90%] rounded-xl border-2 border-[#b99663]/70 bg-[#fbf8ef]/90 px-4 py-2.5 shadow-sm">
                <div className="pointer-events-none absolute inset-0.5 rounded-lg border border-dashed border-[#c7a878]/60" />
                <span
                  style={{ fontFamily: 'var(--font-khmer-title)' }}
                  className={`relative text-[#7c5624] ${embedded ? 'text-[12px]' : 'text-[15px]'}`}
                >
                  {guestLabel}
                </span>
              </div>

              <p className={`mt-4 font-bold text-[#6c4c21] ${embedded ? 'text-[11px]' : 'text-[13.5px]'}`}>
                {eventConfig.dateText}
              </p>
              <p
                className={`mt-1.5 max-w-[260px] leading-relaxed font-medium text-[#6c4c21]/90 ${
                  embedded ? 'text-[9.8px]' : 'text-[12px]'
                }`}
              >
                {eventConfig.venueText}
              </p>
            </div>

            {/* Open Invitation Button + Pavilion Illustration */}
            <div className="relative z-10 mt-3 flex w-full flex-col items-center">
              <button
                type="button"
                onClick={() => setOpened(true)}
                className={`cursor-pointer rounded-full border border-[#cbb382] bg-gradient-to-b from-[#f7f1dc] to-[#dfd2ad] font-bold text-[#62471f] shadow-[0_6px_18px_rgba(98,71,31,0.22)] transition hover:scale-[1.03] active:scale-95 ${
                  embedded ? 'px-5 py-2 text-[11px]' : 'px-7 py-2.5 text-[13px]'
                }`}
              >
                ✦ សូមចុចបើកសំបុត្រ ✦
              </button>

              {/* Garden Glass Pavilion Vector */}
              <svg viewBox="0 0 320 96" className="mt-3 w-[86%] opacity-85" fill="none">
                <path
                  d="M115 36 L135 6 H185 L205 36 Z"
                  fill="#8c9678"
                  stroke="#5d664e"
                  strokeWidth="1.2"
                />
                <rect
                  x="88"
                  y="36"
                  width="144"
                  height="54"
                  fill="#e7eadc"
                  stroke="#5d664e"
                  strokeWidth="1.3"
                />
                <path d="M144 90 V52 C144 44 176 44 176 52 V90" stroke="#5d664e" strokeWidth="1.2" />
                <line x1="114" y1="36" x2="114" y2="90" stroke="#5d664e" strokeWidth="1.1" />
                <line x1="206" y1="36" x2="206" y2="90" stroke="#5d664e" strokeWidth="1.1" />
                {/* Flower bushes */}
                <circle cx="35" cy="84" r="18" fill="#c79563" />
                <circle cx="62" cy="88" r="15" fill="#708469" />
                <circle cx="285" cy="84" r="18" fill="#c79563" />
                <circle cx="258" cy="88" r="15" fill="#708469" />
              </svg>
            </div>
          </div>
        ) : (
          /* OPENED FULL DIGITAL INVITATION (Matches step_61_shot_1_hero_preview_full.png 1:1) */
          <div className={`relative z-10 px-5 ${embedded ? 'pt-10 pb-14' : 'pt-12 pb-16'}`}>
            {/* Close cover toggle at top-left */}
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => setOpened(false)}
                className="cursor-pointer rounded-full bg-white/75 px-3 py-1 text-[10.5px] font-semibold text-[#6e522b] shadow-xs backdrop-blur-xs transition hover:bg-white"
              >
                ← ក្របសំបុត្រ
              </button>
              <span className="animate-sparkle text-xs text-[#9c7336]">✦ Zoroqt E-Invite ✦</span>
            </div>

            {/* Section 1: Formal Khmer Wedding Invitation */}
            <section id="inv-main" className="mt-3 text-center">
              <div className="flex flex-col items-center leading-none text-[#8d6126]">
                <span
                  style={{ fontFamily: "'Great Vibes', 'Cormorant Garamond', serif" }}
                  className={embedded ? 'text-[38px]' : 'text-[48px]'}
                >
                  S
                </span>
                <span className="-my-1 font-serif text-sm italic">&amp;</span>
                <span
                  style={{ fontFamily: "'Great Vibes', 'Cormorant Garamond', serif" }}
                  className={embedded ? 'text-[38px]' : 'text-[48px]'}
                >
                  V
                </span>
              </div>

              <h2
                style={{ fontFamily: 'var(--font-khmer-title)' }}
                className={`mt-2 text-[#7c5624] ${embedded ? 'text-[14.5px]' : 'text-[18px]'}`}
              >
                សិរីមង្គលអាពាហ៍ពិពាហ៍
              </h2>

              {/* Parents Grid */}
              <div className="mt-3 grid grid-cols-2 gap-2 text-[11px] font-bold text-[#533e1f]">
                <div className="space-y-0.5">
                  <div>លោក សុវណ្ណ រិទ្ធី</div>
                  <div>លោកស្រី គឹម សុផល្លី</div>
                </div>
                <div className="space-y-0.5">
                  <div>លោក ចាន់ ដារា</div>
                  <div>លោកស្រី សេង សុភា</div>
                </div>
              </div>

              <p
                style={{ fontFamily: 'var(--font-khmer-title)' }}
                className="mt-3.5 text-[11.5px] text-[#8a622d]"
              >
                សូមគោរពអញ្ជើញ
              </p>

              <p className="mt-2 leading-[1.75] text-[#533e1f]/95">
                ឯកឧត្តម ឧកញ៉ា លោកជំទាវ លោក លោកស្រី អ្នកនាង កញ្ញា និងប្រិយមិត្ត អញ្ជើញចូលរួមជាអធិបតី
                និងជាភ្ញៀវកិត្តិយស ដើម្បីប្រសិទ្ធិពរជ័យសិរីសួស្ដីជ័យមង្គលក្នុង
                ពិធីរៀបអាពាហ៍ពិពាហ៍ កូនប្រុស កូនស្រី របស់ខ្ញុំ
              </p>

              {/* Bride & Groom */}
              <div className="mt-4 grid grid-cols-3 items-center gap-1">
                <div>
                  <div className="text-[10px] text-[#7a5d34]">កូនប្រុសនាម</div>
                  <div
                    style={{ fontFamily: 'var(--font-khmer-title)' }}
                    className={`mt-1 text-[#7c5624] ${embedded ? 'text-[11.5px]' : 'text-[14px]'}`}
                  >
                    {eventConfig.groomName}
                  </div>
                </div>
                <div className="text-[10.5px] font-bold text-[#8a622d]">ជាគូនឹង</div>
                <div>
                  <div className="text-[10px] text-[#7a5d34]">កូនស្រីនាម</div>
                  <div
                    style={{ fontFamily: 'var(--font-khmer-title)' }}
                    className={`mt-1 text-[#7c5624] ${embedded ? 'text-[11.5px]' : 'text-[14px]'}`}
                  >
                    {eventConfig.brideName}
                  </div>
                </div>
              </div>

              <div className="mt-4 space-y-1 text-[#533e1f]">
                <p className="font-semibold">
                  ដែលនឹងពិសារភោជនាអាហារនៅ {eventConfig.dateText}
                </p>
                <p className="text-[10.5px] opacity-85">
                  {eventConfig.buddhistDateText}
                </p>
                <p className="text-[10.5px]">
                  {eventConfig.venueText}
                </p>
                <p className="pt-1 text-[10.5px] font-semibold">ដោយមេត្រីភាព។ សូមអរគុណ!</p>
              </div>
            </section>

            {/* Section 2: Live Countdown & December 2026 Calendar */}
            <section
              id="inv-calendar"
              className="mt-6 rounded-2xl border border-[#cbb68c]/60 bg-white/75 p-4 text-center shadow-xs backdrop-blur-xs"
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
                    className="rounded-xl border border-[#dfd1b4] bg-[#fbf8f0] py-2"
                  >
                    <div className="text-base font-bold text-[#7c5624]">
                      {toKhmerNum(String(box.val).padStart(2, '0'))}
                    </div>
                    <div className="text-[10px] text-[#7a684e]">{box.label}</div>
                  </div>
                ))}
              </div>

              <div className="mt-4">
                <div
                  style={{ fontFamily: 'var(--font-khmer-title)' }}
                  className="text-xs text-[#7c5624]"
                >
                  ប្រតិទិន · ខែធ្នូ ឆ្នាំ២០២៦
                </div>
                <div className="mt-2.5 grid grid-cols-7 gap-1 text-[10px] font-bold text-[#8a704c]">
                  {KH_WEEKDAYS.map((d) => (
                    <div key={d}>{d}</div>
                  ))}
                </div>
                <div className="mt-1.5 grid grid-cols-7 gap-1 text-[10.5px]">
                  {Array.from({ length: DEC_2026_OFFSET }).map((_, i) => (
                    <div key={`empty-${i}`} />
                  ))}
                  {DEC_2026_DAYS.map((day) => {
                    const isWedding = day === 12;
                    return (
                      <div
                        key={day}
                        className={`flex h-6 items-center justify-center rounded-full ${
                          isWedding
                            ? 'bg-[#8d6126] font-bold text-white shadow-xs'
                            : 'text-[#5c482c]'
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
                  className="mt-3.5 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#c7ae7c] bg-[#f8f2e2] px-4 py-1.5 text-[11px] font-semibold text-[#6c4c21] transition hover:bg-[#efe4c8]"
                >
                  <Calendar className="size-3.5" />
                  <span>ទាញយកប្រតិទិន</span>
                </button>
              </div>
            </section>

            {/* Section 3: Location & Interactive RSVP */}
            <section
              id="inv-rsvp"
              className="mt-4 rounded-2xl border border-[#cbb68c]/60 bg-white/80 p-4 backdrop-blur-xs"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#7c5624]">
                  <MapPin className="size-3.5" /> សួនអង្គរភោជនីយដ្ឋាន (សៀមរាប)
                </span>
                <a
                  href="https://maps.google.com/?q=Siem+Reap+Road+60"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-[#8d6126] px-2.5 py-1 text-[10px] font-semibold text-white"
                >
                  ផែនទី
                </a>
              </div>

              <div className="mt-3 border-t border-[#e7dcc4] pt-3">
                <div className="text-center text-xs font-bold text-[#7c5624]">
                  បញ្ជាក់វត្តមាន &amp; ជូនពរ (RSVP)
                </div>
                {rsvpSent ? (
                  <div className="mt-2 flex items-center justify-center gap-1.5 rounded-xl bg-emerald-50 py-2.5 text-xs font-semibold text-emerald-700">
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
                      className="h-8 w-full rounded-lg border border-[#dfd2b7] bg-white px-2.5 text-[11px] focus:outline-none"
                    />
                    <input
                      type="text"
                      value={guestWish}
                      onChange={(e) => setGuestWish(e.target.value)}
                      placeholder="ពាក្យជូនពរគូស្វាមីភរិយាថ្មី..."
                      className="h-8 w-full rounded-lg border border-[#dfd2b7] bg-white px-2.5 text-[11px] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="inline-flex h-8 w-full cursor-pointer items-center justify-center gap-1 rounded-lg bg-[#8d6126] text-[11px] font-semibold text-white transition hover:bg-[#77501d]"
                    >
                      <Send className="size-3" /> ផ្ញើការបញ្ជាក់វត្តមាន
                    </button>
                  </form>
                )}
              </div>
            </section>

            {/* Zoroqt Credit Footer */}
            <div className="mt-6 text-center text-[10.5px] font-medium text-[#6f5735]/80">
              រចនាដោយ <span className="font-bold text-[#7c5624]">Zoroqt</span>
            </div>
          </div>
        )}

        {/* Floating Music & Menu Controls (Bottom Right, Matches step_61_shot_1_hero_preview_full.png) */}
        {opened && (
          <div className="sticky right-3 bottom-3 z-20 ml-auto flex w-fit flex-col items-end gap-2 pr-3 pb-2">
            {menuOpen && (
              <div className="mb-1 flex flex-col gap-1 rounded-2xl border border-[#dfd2b7] bg-[#fbf8f0]/95 p-2 text-[11px] font-semibold text-[#6c4c21] shadow-lg backdrop-blur-md">
                <button
                  type="button"
                  onClick={() => scrollToInside('inv-main')}
                  className="cursor-pointer rounded-lg px-2.5 py-1 text-left hover:bg-[#efe5ce]"
                >
                  សំបុត្រអញ្ជើញ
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
  return (
    <div className="min-h-screen bg-[#ded6c6] py-0 sm:py-6">
      <div className="mx-auto mb-3 hidden max-w-[440px] items-center justify-between px-2 sm:flex">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5c4938] hover:text-[#9b7763]"
        >
          <ArrowLeft className="size-3.5" /> Back to Zoroqt Store
        </Link>
        <span className="text-xs font-medium text-[#7c6a58]">Interactive Live Preview</span>
      </div>
      <div className="overflow-hidden sm:mx-auto sm:max-w-[440px] sm:rounded-[32px]">
        <HeroPreviewCard />
      </div>
    </div>
  );
};
