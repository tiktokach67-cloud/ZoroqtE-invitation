import React from 'react';
import { SITE_CONFIG } from '../data/catalog';

type DocType = 'terms' | 'privacy' | 'refund';

const DOCS: Record<
  DocType,
  {
    title: string;
    updated: string;
    intro: string;
    sections: { heading: string; body: string }[];
  }
> = {
  terms: {
    title: 'Terms & Conditions',
    updated: 'Last updated: 2 November 2026',
    intro:
      'These Terms govern your use of ZoroqtE-invitation.com (the "Site"), operated by Zoroqt ("we", "us"). By browsing or using the Site, you agree to these Terms.',
    sections: [
      {
        heading: '1. What we offer',
        body: 'Zoroqt provides customizable digital invitation templates completely free to use on ZoroqtE-invitation.com. You can personalize your invitation and share it through a link that includes event details, a schedule, a photo gallery, music, a map, guest RSVP, and guest wishes. Physical (printed) invitation designs and gift sets shown on the Site are ordered directly with our team via Telegram.',
      },
      {
        heading: '2. Your account',
        body: 'When you purchase a digital template, we create an account using your checkout email and send your sign-in credentials. You are responsible for keeping your login credentials confidential.',
      },
      {
        heading: '3. Prices & payment',
        body: 'All prices are displayed in US Dollars (USD) and are one-time payments per invitation template unless stated otherwise. Payments are processed securely via ABA PayWay / KHQR.',
      },
      {
        heading: '4. No refunds',
        body: 'Because digital templates are unlocked immediately upon payment confirmation, all sales are final as described in our Refund Policy.',
      },
      {
        heading: '5. Using your template',
        body: 'Each purchase grants you a personal, non-transferable license to customize and share one digital event invitation on Zoroqt.',
      },
      {
        heading: '6. Contact us',
        body: `If you have any questions about these Terms, please contact Zoroqt via email at ${SITE_CONFIG.contactEmail} or Telegram (${SITE_CONFIG.telegramUrl}).`,
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    updated: 'Last updated: 2 November 2026',
    intro:
      'This policy explains what personal information Zoroqt ("we", "us") collects on ZoroqtE-invitation.com, why we collect it, and how we look after it.',
    sections: [
      {
        heading: '1. Information we collect',
        body: 'We only collect what we need to sell you a template and run your invitation: checkout details (your name, email address, and optional Telegram/phone number), account credentials (stored encrypted), and payment confirmation IDs from ABA PayWay.',
      },
      {
        heading: '2. How we use it',
        body: 'We use your details to provision your Zoroqt invitation editor account, send order confirmations, host your public invitation link for guests, and provide customer support.',
      },
      {
        heading: '3. What your guests can see',
        body: 'Anyone with your unique invitation link can view the event information, photos, music, and map you publish on your invitation.',
      },
      {
        heading: '4. Keeping it safe',
        body: 'We protect your data with HTTPS encryption, hashed passwords, and restricted administrative access.',
      },
      {
        heading: '5. Contact us',
        body: `For privacy inquiries or data deletion requests, reach out to ${SITE_CONFIG.contactEmail}.`,
      },
    ],
  },
  refund: {
    title: 'Refund Policy',
    updated: 'Last updated: 2 November 2026',
    intro:
      'Please read this before you buy. In short: all sales are final, but if something goes wrong with your payment, Zoroqt will make it right.',
    sections: [
      {
        heading: '1. All sales are final',
        body: 'Our digital templates are delivered as soon as your payment is confirmed, so we do not offer refunds after purchase, including if you change your mind or no longer need the invitation.',
      },
      {
        heading: '2. Check before you pay',
        body: "Look through the template's photos, video preview, and interactive demo so you know exactly how it looks. Double-check that your email and Telegram number are accurate so your login credentials reach you immediately.",
      },
      {
        heading: '3. If something goes wrong',
        body: 'If your banking app deducted payment via ABA KHQR and you did not receive your Zoroqt account email within 10 minutes, send your payment receipt to our Telegram support and we will activate your template right away or issue a full refund for duplicate charges.',
      },
      {
        heading: '4. Contact us',
        body: `Contact Zoroqt Support on Telegram (${SITE_CONFIG.telegramUrl}) or call ${SITE_CONFIG.contactPhoneDisplay}.`,
      },
    ],
  },
};

export const LegalPage: React.FC<{ doc: DocType }> = ({ doc }) => {
  const data = DOCS[doc];

  return (
    <div className="mx-auto max-w-[820px] px-5 pt-28 pb-20 sm:px-8">
      <span className="text-xs font-bold tracking-[0.18em] text-[#9b7763] uppercase">
        Legal
      </span>
      <h1 className="lp-heading mt-2 text-3xl font-bold text-[#3c3128] sm:text-4xl">
        {data.title}
      </h1>
      <p className="mt-1.5 text-xs text-[#8e8072]">{data.updated}</p>

      <div className="mt-7 rounded-3xl border border-[#ece3d6] bg-white p-6 shadow-xs sm:p-9">
        <p className="text-sm leading-relaxed text-[#5c4e42]">{data.intro}</p>
        <div className="mt-6 space-y-6">
          {data.sections.map((sec) => (
            <div key={sec.heading}>
              <h2 className="text-base font-bold text-[#3c3128]">{sec.heading}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#6d5f53]">
                {sec.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
