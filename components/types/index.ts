import data from "../data/data.json";

export interface LinkType {
  name: string;
  href: string;
  active?: boolean;
  sublinks?: LinkType[];
}

export interface TopbarData {
  phone: string;
  email: string;
  address: string;
  socials: { icon: string; href: string }[];
}

export interface HeaderData {
  topbar: TopbarData;
  logo_image: string;
  logo_text: string;
  logo_subtext: string;
  links: LinkType[];
  button_text: string;
  button_link: string;
}

export interface FooterContactCard {
  icon: string;
  label: string;
  value: string;
}

export interface FooterData {
  logo_image: string;
  bg_image: string;
  logo_text: string;
  logo_subtext: string;
  description: string;
  socials: { icon: string; href: string }[];
  explore_links: LinkType[];
  service_links: LinkType[];
  useful_links: LinkType[];
  contact_cards: FooterContactCard[];
  button_text: string;
  button_link: string;
  copyright: string;
  powered_by?: { label: string; href: string };
}

export interface HeroSectionData {
  eyebrow: string;
  title_line1: string;
  title_highlight: string;
  title_end: string;
  description: string;
  button_text: string;
  button_link: string;
  left_image: string;
  right_image: string;
}

export interface AboutSectionData {
  eyebrow: string;
  title_line1: string;
  title_highlight: string;
  title_line2: string;
  description: string;
  button_text: string;
  button_link: string;
  video_label: string;
  main_image: string;
  secondary_image: string;
  at_a_glance_label: string;
  stats: { icon: string; value: string; label: string }[];
}

export interface ServiceItem {
  slug: string;
  icon: string;
  title: string;
  description: string;
  featured?: boolean;
  image?: string;
  intro?: string;
  callout?: string;
  help_title?: string;
  help_body?: string;
  gallery_images?: string[];
  care_title?: string;
  care_items?: { title: string; desc: string }[];
}

export interface ServicesSectionData {
  eyebrow: string;
  title_line1: string;
  title_highlight: string;
  description: string;
  button_text: string;
  button_link: string;
  items: ServiceItem[];
}

export interface WhyChooseSectionData {
  eyebrow: string;
  title_line1: string;
  title_highlight: string;
  description: string;
  left_image: string;
  badge_text: string;
  features: { icon: string; title: string }[];
  bottom_image: string;
  card_title: string;
  card_description: string;
  button_text: string;
  button_link: string;
}

export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
}

export interface TestimonialsSectionData {
  eyebrow: string;
  title_line1: string;
  title_highlight: string;
  description: string;
  items: TestimonialItem[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqSectionData {
  title_line1: string;
  title_line2: string;
  title_line3: string;
  subtitle: string;
  button_text: string;
  button_link: string;
  items: FaqItem[];
}

export interface BlogPost {
  slug: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
  author?: string;
  read_time?: string;
  quote?: string;
  section1_title?: string;
  section1_body?: string;
  section1_image?: string;
  steps_title?: string;
  steps?: { badge: string; desc: string }[];
  tips_title?: string;
  tips_body?: string;
  tips_image?: string;
  conclusion?: string;
}

export interface BlogSectionData {
  eyebrow: string;
  title: string;
  subtitle: string;
  button_text: string;
  featured: BlogPost;
  posts: BlogPost[];
}

export interface PageConfig {
  metadata: {
    title: string;
    description?: string;
  };
  components: { key: string; component: string }[];
}

export interface GallerySectionData {
  items: { src: string; title: string }[];
}

export interface LegalSectionData {
  sections: { heading: string; body: string }[];
}

export interface StatsSectionData {
  items: { value: string; label: string }[];
}

export interface TeamMember {
  slug: string;
  name: string;
  role: string;
  qualification: string;
  icon: string;
  image: string;
  experience?: string;
  bio?: string;
  about?: string;
  stats?: { value: string; label: string }[];
  education?: string[];
  clinical_experience?: string[];
  specializations?: string[];
  hours?: { day: string; time: string }[];
}

export interface TeamSectionData {
  title_line1: string;
  title_highlight: string;
  subtitle: string;
  members: TeamMember[];
}

export interface MissionVisionBlock {
  title_line1: string;
  title_highlight: string;
  icon: string;
  description: string;
  image: string;
  points: { icon: string; label: string }[];
}

export interface MissionVisionSectionData {
  mission: MissionVisionBlock;
  vision: MissionVisionBlock;
}

export interface ContactSectionData {
  cards: { icon: string; title: string; lines: string[] }[];
  eyebrow: string;
  title: string;
  map_url: string;
  button_text: string;
}

export interface AwardsSectionData {
  eyebrow: string;
  title: string;
  description: string;
  overview_image: string;
  list_title: string;
  items: { title: string; year: string; image: string }[];
}

export interface AppointmentSectionData {
  why_title_line1: string;
  why_title_line2: string;
  benefits: { icon: string; title: string }[];
  bottom_image: string;
  form_title: string;
  time_slots: string[];
  consultation_types: string[];
  button_text: string;
}

export interface SiteData {
  common: {
    Header: HeaderData;
    Footer: FooterData;
  };
  pages: Record<string, PageConfig>;
  sections: {
    hero: HeroSectionData;
    about: AboutSectionData;
    services: ServicesSectionData;
    why_choose: WhyChooseSectionData;
    testimonials: TestimonialsSectionData;
    faq: FaqSectionData;
    blog: BlogSectionData;
    gallery: GallerySectionData;
    privacyPolicy: LegalSectionData;
    termsConditions: LegalSectionData;
    stats: StatsSectionData;
    team: TeamSectionData;
    missionVision: MissionVisionSectionData;
    contact: ContactSectionData;
    awards: AwardsSectionData;
    appointment: AppointmentSectionData;
  };
}

export const siteData = data as SiteData;
export const common = siteData.common;
export const pages = siteData.pages;
export const sections = siteData.sections;
