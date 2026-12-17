export interface Milestone {
  id: string;
  period: string;
  title: string;
  role: string;
  place: string;
  note: string;
  source?: { label: string; href: string };
}

export interface Initiative {
  label: string;
  figure: string;
  detail: string;
}

export interface Voice {
  numeral: string;
  theme: string;
  text: string;
  urdu: boolean;
  attribution: string;
}

export interface PressItem {
  date: string;
  outlet: string;
  title: string;
  href: string;
}

export const PARTNERS = [
  "FPCCI",
  "TDAP · WEXNET",
  "SMEDA",
  "Ghazi University",
  "Arts Council DG Khan",
  "Brooklyn Chamber",
];

export const MILESTONES: Milestone[] = [
  {
    id: "founding",
    period: "29 May 2021",
    title: "Dera Ghazi Khan Women Chamber",
    role: "Founder",
    place: "Dera Ghazi Khan",
    note: "Founded the Dera Ghazi Khan Women Chamber of Commerce & Industry as the voice of underprivileged women entrepreneurs of South Punjab—so that women running small businesses from home, in villages and towns, would have an institution of their own.",
    source: { label: "dgkwcci.pk", href: "https://dgkwcci.pk/" },
  },
  {
    id: "presidency",
    period: "2021 — 2025",
    title: "Presidency & Executive Committee",
    role: "President · Executive Committee",
    place: "Dera Ghazi Khan",
    note: "Led the chamber through its formative years—building ties with the district administration, universities and national trade bodies—and continues to serve on its Executive Committee.",
    source: {
      label: "dgkwcci.pk",
      href: "https://dgkwcci.pk/dc-mehr-shahid-zaman-lak-meets-the-cabinet-of-women-chamber-of-commerce-dgk/",
    },
  },
  {
    id: "embroidery",
    period: "November 2024",
    title: "Embroidery Center",
    role: "26 Women Employed",
    place: "Dera Ghazi Khan",
    note: "The chamber opened its own embroidery center, giving 26 women paid, dignified work in hand embroidery—turning a skill practised at home into a livelihood.",
    source: {
      label: "dgkwcci.pk",
      href: "https://dgkwcci.pk/embroidery-center-has-been-started-by-women-chamber-of-commerce-and-industry-alhamdulillah-26-women-are-employed/",
    },
  },
  {
    id: "wexnet",
    period: "January 2025",
    title: "WEXNET 2025 · Lahore Expo",
    role: "Honoured by TDAP",
    place: "Lahore",
    note: "Represented Dera Ghazi Khan at TDAP’s 12th WEXNET, welcomed participants at the 33rd National Exporters Training Programme, and received a shield from the Secretary of TDAP in recognition of her work.",
    source: {
      label: "The Nation",
      href: "https://www.nation.com.pk/13-Jan-2025/wexnet2025-showcases-powerful-entrepreneurship-spirit-by-pakistani-women",
    },
  },
  {
    id: "fpcci",
    period: "Ongoing",
    title: "FPCCI General Body",
    role: "Member, representing DGKWCCI",
    place: "Karachi · National",
    note: "Represents the women entrepreneurs of Dera Ghazi Khan in the General Body of the Federation of Pakistan Chambers of Commerce & Industry—bringing the concerns of South Punjab to the national business table.",
    source: {
      label: "FPCCI",
      href: "https://fpcci.org.pk/wp-content/uploads/2025/11/04-11-2025-SC-WOMEN-2024-25.pdf",
    },
  },
  {
    id: "saudi",
    period: "2026",
    title: "Jeddah · Saudi Arabia",
    role: "International Market Linkages",
    place: "Jeddah",
    note: "Met Pakistan’s Consulate in Jeddah to secure a dedicated display space for products made by the women of Dera Ghazi Khan inside a Saudi shopping mall, alongside business-to-business linkages for handicrafts and food enterprises.",
    source: {
      label: "dgkwcci.pk",
      href: "https://dgkwcci.pk/newly-elected-dgkwcci-office-bearers-take-oath-pledge-to-empower-women-entrepreneurs/",
    },
  },
];

export const INITIATIVES: Initiative[] = [
  {
    label: "Embroidery Center",
    figure: "26",
    detail: "Women employed in hand embroidery at the chamber’s own center.",
  },
  {
    label: "Skill Institute",
    figure: "DG Khan",
    detail: "Skills and incubation center at Darkhana Wala for women starting from home.",
  },
  {
    label: "Institutional MoUs",
    figure: "5+",
    detail: "Ghazi University, Arts Council DG Khan, Mir Chakar Khan Rind University, Brooklyn Chamber and Chinese partners.",
  },
  {
    label: "Markets Reached",
    figure: "3",
    detail: "Local, national at WEXNET, and international through Jeddah, Saudi Arabia.",
  },
];

export const VOICES: Voice[] = [
  {
    numeral: "I",
    theme: "Health & Dignity",
    text: "ویمن چیمبر نہ صرف خواتین کی معاشی ترقی کے لیے کام کر رہا ہے بلکہ ان کی صحت اور تحفظ کو یقینی بنانے کے لیے بھی سرگرم ہے۔",
    urdu: true,
    attribution: "Farah Bashir · Address at the Women Chamber, November 2024",
  },
  {
    numeral: "II",
    theme: "Small Business, Real Living",
    text: "Women who are doing business on a small scale can earn a good living if they can polish it up and take it forward.",
    urdu: false,
    attribution: "Founding Mission · Dera Ghazi Khan Women Chamber",
  },
  {
    numeral: "III",
    theme: "Home & Abroad",
    text: "We also have a mission to show how women can showcase their business skills abroad and domestically.",
    urdu: false,
    attribution: "Founding Mission · Dera Ghazi Khan Women Chamber",
  },
];

export const PRESS: PressItem[] = [
  {
    date: "Jan 2025",
    outlet: "The Nation",
    title: "WEXNET 2025 showcases powerful entrepreneurship spirit by Pakistani women",
    href: "https://www.nation.com.pk/13-Jan-2025/wexnet2025-showcases-powerful-entrepreneurship-spirit-by-pakistani-women",
  },
  {
    date: "Jan 2025",
    outlet: "The Express Tribune",
    title: "WEXNET promotes global opportunities",
    href: "https://tribune.com.pk/story/2521411/wexnet-promotes-global-opportunities",
  },
  {
    date: "Jan 2025",
    outlet: "The News Lark",
    title: "Founder of the Women Chamber DG Khan meets Secretary TDAP at WEXNET",
    href: "https://www.thenewslark.com/archives/9882",
  },
  {
    date: "Dec 2024",
    outlet: "Dawn",
    title: "Ghazi University seminar on women’s leadership — National Working Women’s Day",
    href: "https://www.dawn.com/news/1880852",
  },
  {
    date: "Nov 2024",
    outlet: "DGKWCCI",
    title: "Embroidery center started — 26 women employed",
    href: "https://dgkwcci.pk/embroidery-center-has-been-started-by-women-chamber-of-commerce-and-industry-alhamdulillah-26-women-are-employed/",
  },
];
