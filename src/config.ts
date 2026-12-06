// All event content and copy lives in this file.
// Changing the event, the wording or the questions should only touch this file.

export const SOURCE_TAG = 'weltrade-phc-partners'

export const event = {
  name: 'Weltrade Partners Summit, Port Harcourt',
  shortName: 'Weltrade Partners Summit',
  city: 'Port Harcourt',
  dateLabel: 'Saturday, 5 December 2026',
  dateIso: '2026-12-05',
  venue: 'Golden Tulip Garden Hotel, Port Harcourt',
}

export const meta = {
  title: 'Weltrade Partners Summit, Port Harcourt | Saturday, 5 December 2026',
  description:
    'Become a Weltrade partner and earn by referring traders. Register for the Weltrade Partners Summit at Golden Tulip Garden Hotel, Port Harcourt, on Saturday, 5 December 2026.',
  themeColor: '#0a1445',
}

export const hero = {
  eyebrow: event.name,
  headline: 'Build a partner business with Weltrade',
  intro:
    'You already know traders. As a Weltrade partner, you refer those traders to Weltrade and you earn from it.',
}

export const opportunity = {
  heading: 'How the partnership works',
  steps: [
    {
      title: 'You refer traders',
      body: 'Introduce traders from your group, your class or your client list to Weltrade.',
    },
    {
      title: 'They trade with Weltrade',
      body: 'The traders you refer open their own Weltrade accounts and trade on them.',
    },
    {
      title: 'You earn as a partner',
      body: 'You earn from the activity of the traders you refer. What you earn depends on the traders you bring and how they trade.',
    },
  ],
  audience:
    'The summit is for people who run trading communities, teach traders, or already refer traders to a broker and want to do it properly with Weltrade.',
}

export const details = {
  heading: 'Event details',
  rows: [
    { label: 'Event', value: event.name },
    { label: 'Date', value: event.dateLabel },
    { label: 'Venue', value: event.venue },
  ],
}

export const form = {
  heading: 'Register for the summit',
  // Progress label: "Your details" on the first screen, "Question 3 of 6" on question screens.
  questionLabel: (n: number, total: number) => `Question ${n} of ${total}`,
  step1: {
    title: 'Your details',
    fullName: { label: 'Full Name', placeholder: 'Your full name' },
    email: { label: 'Email Address', placeholder: 'you@example.com' },
    phone: { label: 'Phone Number', placeholder: '0803 000 0000', hint: 'Nigerian number, for example 0803 000 0000' },
    consent:
      'I agree that Weltrade can contact me about this summit and the Weltrade partner programme by email, phone, WhatsApp or Telegram. I have read the',
    consentPrivacy: 'Privacy Policy',
    consentAnd: 'and the',
    consentTerms: 'Terms of Use',
    continue: 'Continue',
  },
  step2: {
    multiHint: 'Select all that apply',
    back: 'Back',
    submit: 'Submit registration',
    submitting: 'Submitting...',
  },
  errors: {
    fullName: 'Enter your full name',
    email: 'Enter a valid email address',
    phone: 'Enter a valid Nigerian phone number, for example 0803 000 0000',
    consent: 'Tick this box to continue',
  },
  retry:
    'We could not complete your registration just now. Check your connection and tap Submit registration again. Your answers are still here.',
  qualified: {
    heading: 'You are registered',
    body: 'Taking you to our Telegram bot for your next steps.',
    link: 'Open Telegram',
  },
  notQualified:
    'Thank you for your interest. This summit is for people building a partner business with Weltrade. We will keep you posted on other events.',
}

export type Question = {
  key: string
  label: string
  multi: boolean
  options: { value: string; label: string }[]
}

// Option values are stable codes for n8n scoring. Labels are what the person sees.
// No option is marked as better or worse here. Scoring happens only in n8n.
export const questions: Question[] = [
  {
    key: 'profile',
    label: 'Which of these describes you best?',
    multi: false,
    options: [
      { value: 'existing_ib', label: 'I already refer traders to another broker as an IB or affiliate' },
      { value: 'community_owner', label: 'I run a trading community, group, channel or signal service' },
      { value: 'educator', label: 'I teach or mentor traders' },
      { value: 'trader_with_audience', label: 'I am a trader with an audience I can introduce to a broker' },
      { value: 'trader_no_audience', label: 'I am a trader with no audience yet' },
      { value: 'learner', label: 'I am just here to learn trading' },
    ],
  },
  {
    key: 'partner_experience',
    label: 'How long have you been a partner in this industry?',
    multi: false,
    options: [
      { value: 'over_3_years', label: 'More than 3 years' },
      { value: '1_to_3_years', label: '1 to 3 years' },
      { value: 'under_1_year', label: 'Under 1 year' },
      { value: 'not_partner', label: 'I am not a partner yet' },
    ],
  },
  {
    key: 'referrals_first_3_months',
    label: 'How many traders can you realistically introduce in your first three months?',
    multi: false,
    options: [
      { value: 'over_50', label: 'More than 50' },
      { value: '21_to_50', label: '21 to 50' },
      { value: '10_to_20', label: '10 to 20' },
      { value: 'under_10', label: 'Under 10' },
      { value: 'unknown', label: 'I do not know yet' },
    ],
  },
  {
    key: 'audience_channels',
    label: 'Where do your traders or audience sit right now?',
    multi: true,
    options: [
      { value: 'telegram', label: 'Telegram group or channel' },
      { value: 'whatsapp', label: 'WhatsApp group' },
      { value: 'instagram_tiktok', label: 'Instagram or TikTok following' },
      { value: 'physical_classes', label: 'Physical classes or academy' },
      { value: 'one_on_one', label: 'One on one clients' },
      { value: 'none', label: 'Nowhere yet' },
    ],
  },
  {
    key: 'start_timeline',
    label: 'How soon do you want to start earning as a partner?',
    multi: false,
    options: [
      { value: 'immediately', label: 'Immediately after the summit' },
      { value: 'within_1_month', label: 'Within one month' },
      { value: 'within_3_months', label: 'Within three months' },
      { value: 'exploring', label: 'Just exploring for now' },
    ],
  },
  {
    key: 'can_attend_in_person',
    label: `Can you attend in person in ${event.city} on ${event.dateLabel}?`,
    multi: false,
    options: [
      { value: 'yes', label: 'Yes' },
      { value: 'no', label: 'No' },
    ],
  },
]

// Selecting this option in a multi select question clears the others, and the other way round.
export const EXCLUSIVE_OPTION = 'none'

export const footer = {
  risk:
    'Trading forex and other leveraged products carries a high level of risk and may not be suitable for everyone. Partner earnings depend on the traders you refer and are not guaranteed.',
  privacy: 'Privacy Policy',
  terms: 'Terms of Use',
}

// Based on the privacy and terms text already in use on the Lagos summit page,
// with the Lagos specific details swapped for this event.
export type LegalSection = {
  heading?: string
  body: string
  // When set, the body is followed by this email address as a mailto link and a full stop.
  email?: string
}

export const CONTACT_EMAIL = 'support@weltrade.com'
export const SITE_DOMAIN = 'partners.weltradenigeria.online'

export const legal: {
  backLink: string
  effectiveLabel: string
  privacy: { title: string; effectiveDate: string; sections: LegalSection[] }
  terms: { title: string; effectiveDate: string; sections: LegalSection[] }
} = {
  backLink: 'Back to registration',
  effectiveLabel: 'Effective date:',
  privacy: {
    title: 'Privacy Policy',
    effectiveDate: '17 November 2026',
    sections: [
      {
        heading: 'Who we are',
        body: `This registration platform on ${SITE_DOMAIN} collects data for the ${event.name}, an event hosted by Weltrade. Contact for data matters:`,
        email: CONTACT_EMAIL,
      },
      {
        heading: 'What we collect',
        body: 'Full name, email address, phone number, and your answers to the registration questions.',
      },
      {
        heading: 'Why we collect it',
        body: 'To review your registration, send event updates and reminders by Telegram and email, and plan the event experience. Lawful basis: your consent, given at registration.',
      },
      {
        heading: 'What we never do',
        body: 'We do not sell your data, and we do not share it with third parties outside the event organizers and the service providers that power this registration (hosting, data storage, email delivery).',
      },
      {
        heading: 'Retention',
        body: 'Registration data is kept for the event and up to 12 months after, then deleted.',
      },
      {
        heading: 'Your rights',
        body: 'Access your data, correct it, withdraw consent, or request deletion at any time by contacting',
        email: CONTACT_EMAIL,
      },
      {
        heading: 'Cookies and tracking',
        body: 'This site uses Meta Pixel to measure advertising performance. No tracking identifies you personally on this site.',
      },
    ],
  },
  terms: {
    title: 'Terms of Use',
    effectiveDate: '17 November 2026',
    sections: [
      {
        body: 'Registration answers must be truthful. The organizers may decline entry where registration information is inaccurate.',
      },
      {
        body: 'Nothing at the event or on this site is financial advice. Trading involves risk, and decisions you make are your own responsibility.',
      },
      {
        body: 'The organizers may photograph and record the event for promotional use. Attendance implies acceptance unless you object on the day.',
      },
    ],
  },
}
