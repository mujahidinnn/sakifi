// === ARTICLE TYPES ===

export type CitationType = "quran" | "hadith" | "fatwa" | "ijma";

export interface ShariaCitation {
  id: string;
  type: CitationType;
  arabicText: string;
  transliteration?: string;
  translation: string;
  source: string;
  narrator?: string; // for hadith
  scholar?: string; // for fatwa
}

export type ArticleChapter =
  | "fiqh-muamalah"
  | "riba"
  | "gharar-maysir"
  | "islamic-banking"
  | "zakat-wakaf"
  | "hibah-wasiat"
  | "asuransi-syariah"
  | "pasar-modal-syariah";

export interface Article {
  id: string;
  title: string;
  slug: string;
  chapter: ArticleChapter;
  summary: string;
  content: string;
  citations: ShariaCitation[];
  tags: string[];
  readTime: number; // minutes
  publishedAt: string;
  author: string;
  featured?: boolean;
  coverImage?: string; // remote CDN URL for photographic thumbnail
}

export interface ArticleChapterMeta {
  id: ArticleChapter;
  title: string;
  description: string;
  icon: string;
  color: string;
  articleCount?: number;
}

// === TRANSACTION TYPES ===

export type TransactionStatus = "halal" | "haram" | "syubhat" | "makruh";

export interface Transaction {
  id: string;
  name: string;
  category: string;
  status: TransactionStatus;
  description: string;
  reason: string;
  citations: ShariaCitation[];
  examples: string[];
  alternatives?: string[];
}

// === CONTRACT TYPES ===

export type ContractType =
  | "mudharabah"
  | "murabahah"
  | "musyarakah"
  | "ijarah"
  | "salam"
  | "istishna"
  | "wakalah"
  | "kafalah"
  | "rahn"
  | "qardh";

export interface ContractTemplate {
  id: string;
  type: ContractType;
  name: string;
  nameAr: string;
  description: string;
  useCases: string[];
  fields: ContractField[];
  legalBasis: ShariaCitation[];
}

export interface ContractField {
  id: string;
  label: string;
  placeholder: string;
  type: "text" | "number" | "date" | "select" | "textarea" | "percentage";
  required: boolean;
  options?: string[];
  hint?: string;
}

export interface GeneratedContract {
  templateId: string;
  contractType: ContractType;
  contractNumber: string;
  generatedAt: string;
  fields: Record<string, string>;
}

// === CALCULATOR TYPES ===

export interface ZakatMalResult {
  totalAssets: number;
  nisab: number;
  isEligible: boolean;
  zakatAmount: number;
  rate: number;
}

export interface ZakatProfessionResult {
  monthlyIncome: number;
  annualIncome: number;
  nisab: number;
  isEligible: boolean;
  zakatAmount: number;
  rate: number;
}

// === NAVIGATION TYPES ===

export interface NavItem {
  id: string;
  label: string;
  labelEn?: string;
  href: string;
  icon: string;
  badge?: string | number;
  children?: NavItem[];
}
