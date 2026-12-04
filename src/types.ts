export type Lang = 'ar' | 'en';

export type PageRoute = '/' | '/services' | '/projects' | '/tools' | '/contact';

export type LocalizedText = {
  ar: string;
  en: string;
};

export type ServiceId = 'networking' | 'cctv' | 'hvac' | 'power';

export type ShowcaseCategory = 'datacenter' | 'cabling' | 'cctv' | 'hvac' | 'power';

export interface ServicePillar {
  id: ServiceId;
  badge: LocalizedText;
  title: LocalizedText;
  shortTitle: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
  specs: LocalizedText[];
  standards: string[];
  deliverables: LocalizedText[];
  metricLabel: LocalizedText;
  metricValue: string;
}

export interface ShowcaseItem {
  id: string;
  category: ShowcaseCategory;
  title: LocalizedText;
  summary: LocalizedText;
  challenge: LocalizedText;
  solution: LocalizedText;
  standardsUsed: string[];
  date: LocalizedText;
  location: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
  tags: LocalizedText[];
  sourceUrl?: string;
}

export interface ClientItem {
  id: string;
  name: LocalizedText;
  sector: LocalizedText;
  logo: string;
}

export interface EquipmentItem {
  id: string;
  name: string;
  role: LocalizedText;
  description: LocalizedText;
  image: string;
}

export interface BranchInfo {
  label: LocalizedText;
  address: LocalizedText;
  mapUrl?: string;
}

export interface LeadershipMember {
  id: string;
  name: LocalizedText;
  role: LocalizedText;
  email?: string;
}

export interface CompanyInfo {
  name: LocalizedText;
  shortName: LocalizedText;
  tagline: LocalizedText;
  generalManager: LocalizedText;
  leadership: LeadershipMember[];
  phoneDisplay: string;
  phoneHref: string;
  landlineDisplay: string;
  landlineHref: string;
  whatsappNumber: string;
  email: string;
  profilePdfUrl: string;
  profilePdfArUrl: string;
  profilePdfEnUrl: string;
  branches: BranchInfo[];
  workingHours: LocalizedText;
  facebookUrl: string;
  instagramUrl: string;
  websiteUrl: string;
}

export interface FlukeTesterItem {
  id: string;
  name: string;
  category: LocalizedText;
  summary: LocalizedText;
}

export interface AmcPackage {
  id: string;
  name: LocalizedText;
  badge?: LocalizedText;
  audience: LocalizedText;
  slaResponse: LocalizedText;
  visitFrequency: LocalizedText;
  highlighted?: boolean;
  servicesIncluded: ServiceId[];
  features: LocalizedText[];
}

export interface FaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}

export interface QuotePrefill {
  services: ServiceId[];
  note: string;
  sourceLabel: string;
  timestamp: number;
}
