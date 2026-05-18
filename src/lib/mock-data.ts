export type TripStatus = "Draft" | "Pending Review" | "Under Review" | "Revision Requested" | "Approved" | "Rejected" | "Completed";

export interface PurchaseItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  estimatedCost: number;
}

export interface PurchaseList {
  id: string;
  name: string;
  supplier: string;
  category: string;
  status: "Draft" | "Submitted" | "Approved";
  notes?: string;
  items: PurchaseItem[];
}

export interface Trip {
  id: string;
  tripNumber: number;
  name: string;
  country: string;
  countryCode: string;
  year: number;
  budget: number;
  actual: number;
  status: TripStatus;
  manager: string;
  startDate: string;
  endDate: string;
  createdAt: string;
  updatedAt: string;
  officeSuggestedBudget?: number;
  officeNotes?: string;
  purchaseLists: PurchaseList[];
}

export interface Country {
  code: string;
  name: string;
  flag: string;
  totalBudget: number;
  totalActual: number;
  tripsCount: number;
}

export const countries: Country[] = [
  { code: "DXB", name: "Dubai", flag: "🇦🇪", totalBudget: 1_250_000, totalActual: 1_180_000, tripsCount: 5 },
  { code: "BKK", name: "Thailand", flag: "🇹🇭", totalBudget: 680_000, totalActual: 712_000, tripsCount: 3 },
  { code: "DEL", name: "India", flag: "🇮🇳", totalBudget: 540_000, totalActual: 498_000, tripsCount: 4 },
  { code: "CAN", name: "China", flag: "🇨🇳", totalBudget: 920_000, totalActual: 905_000, tripsCount: 4 },
  { code: "IST", name: "Turkey", flag: "🇹🇷", totalBudget: 360_000, totalActual: 342_000, tripsCount: 2 },
];

const lists = (n: number, country: string): PurchaseList[] =>
  Array.from({ length: n }).map((_, i) => ({
    id: `pl-${country}-${i}`,
    name: ["Bridal Fabrics", "Perfume Restock", "Cosmetics Q2", "Accessories Bulk", "Lace Premium"][i % 5],
    supplier: ["Al Noor Trading", "Siam Textiles", "Bombay Silk Co.", "Guangzhou Exports", "Istanbul Lace"][i % 5],
    category: ["Fabrics", "Perfumes", "Cosmetics", "Accessories", "Wedding Lace"][i % 5],
    status: (["Draft", "Submitted", "Approved"] as const)[i % 3],
    notes: "Confirm sample swatches before order.",
    items: Array.from({ length: 4 + (i % 3) }).map((_, j) => ({
      id: `it-${country}-${i}-${j}`,
      name: ["Silk Chiffon", "Oud Royal 50ml", "Matte Lipstick", "Pearl Clutch", "Gold Lace 5m"][j % 5],
      quantity: 20 + j * 5,
      unit: ["m", "pcs", "pcs", "pcs", "m"][j % 5],
      estimatedCost: 1200 + j * 340,
    })),
  }));

export const trips: Trip[] = [
  {
    id: "t-dxb-1", tripNumber: 1, name: "DXB Trip #1 — Spring Bridal",
    country: "Dubai", countryCode: "DXB", year: 2026, budget: 280_000, actual: 264_500,
    status: "Approved", manager: "Aisha Rahman",
    startDate: "2026-01-10", endDate: "2026-01-18",
    createdAt: "2025-11-02", updatedAt: "2026-01-19",
    officeSuggestedBudget: 270_000, officeNotes: "Reduce perfume allocation by 8%.",
    purchaseLists: lists(3, "dxb1"),
  },
  {
    id: "t-dxb-2", tripNumber: 2, name: "DXB Trip #2 — Ramadan Prep",
    country: "Dubai", countryCode: "DXB", year: 2026, budget: 240_000, actual: 0,
    status: "Pending Review", manager: "Aisha Rahman",
    startDate: "2026-02-14", endDate: "2026-02-20",
    createdAt: "2026-01-20", updatedAt: "2026-01-22",
    officeSuggestedBudget: 220_000, officeNotes: "Align with discipline rule on fabrics ratio.",
    purchaseLists: lists(2, "dxb2"),
  },
  {
    id: "t-dxb-3", tripNumber: 3, name: "DXB Trip #3 — Eid Restock",
    country: "Dubai", countryCode: "DXB", year: 2026, budget: 320_000, actual: 0,
    status: "Draft", manager: "Aisha Rahman",
    startDate: "2026-06-12", endDate: "2026-06-20",
    createdAt: "2026-01-15", updatedAt: "2026-01-15",
    purchaseLists: lists(1, "dxb3"),
  },
  {
    id: "t-bkk-1", tripNumber: 1, name: "BKK Trip #1 — Cosmetics",
    country: "Thailand", countryCode: "BKK", year: 2026, budget: 180_000, actual: 195_000,
    status: "Under Review", manager: "Mohamed Sameer",
    startDate: "2026-02-14", endDate: "2026-02-20",
    createdAt: "2025-12-10", updatedAt: "2026-01-21",
    officeSuggestedBudget: 175_000, officeNotes: "Cosmetics ratio above guideline.",
    purchaseLists: lists(2, "bkk1"),
  },
  {
    id: "t-del-1", tripNumber: 1, name: "DEL Trip #1 — Wedding Lace",
    country: "India", countryCode: "DEL", year: 2026, budget: 150_000, actual: 148_000,
    status: "Approved", manager: "Fathima Ibrahim",
    startDate: "2026-03-05", endDate: "2026-03-12",
    createdAt: "2025-11-22", updatedAt: "2026-03-13",
    purchaseLists: lists(2, "del1"),
  },
  {
    id: "t-can-1", tripNumber: 1, name: "CAN Trip #1 — Accessories Bulk",
    country: "China", countryCode: "CAN", year: 2026, budget: 260_000, actual: 252_000,
    status: "Revision Requested", manager: "Hassan Adam",
    startDate: "2026-04-02", endDate: "2026-04-14",
    createdAt: "2026-01-05", updatedAt: "2026-01-22",
    officeSuggestedBudget: 245_000, officeNotes: "Recommended adjustment to accessories category.",
    purchaseLists: lists(3, "can1"),
  },
];

export const dashboardKPIs = {
  finalBudget: 3_750_000,
  actualPurchase: 3_637_000,
  variance: -113_000,
  budgetRatio: 97,
  disciplineScore: 88,
};

export const budgetVsActual = countries.map((c) => ({
  country: c.code,
  budget: c.totalBudget,
  actual: c.totalActual,
}));

export const topCategories = [
  { name: "Fabrics", value: 980_000 },
  { name: "Wedding Lace", value: 620_000 },
  { name: "Perfumes", value: 540_000 },
  { name: "Cosmetics", value: 480_000 },
  { name: "Accessories", value: 410_000 },
  { name: "Garments", value: 360_000 },
  { name: "Undergarments", value: 247_000 },
];

export const ratioByCountry = countries.map((c) => ({
  name: c.name,
  value: Math.round((c.totalActual / c.totalBudget) * 100),
}));

export const yearComparison = [
  { year: "2023", budget: 2_800_000, actual: 2_950_000 },
  { year: "2024", budget: 3_200_000, actual: 3_120_000 },
  { year: "2025", budget: 3_500_000, actual: 3_410_000 },
  { year: "2026", budget: 3_750_000, actual: 3_637_000 },
];

export const disciplineRanking = [
  { manager: "Fathima Ibrahim", score: 96 },
  { manager: "Aisha Rahman", score: 91 },
  { manager: "Hassan Adam", score: 84 },
  { manager: "Mohamed Sameer", score: 78 },
];

export interface Supplier {
  id: string;
  name: string;
  country: string;
  contact: string;
  categories: string[];
  notes: string;
  lastPurchase: string;
  totalSpend: number;
}
export const suppliers: Supplier[] = [
  { id: "s1", name: "Al Noor Trading", country: "Dubai", contact: "+971 50 211 9023", categories: ["Fabrics", "Perfumes"], notes: "Reliable, quick turnaround.", lastPurchase: "2026-01-18", totalSpend: 412_000 },
  { id: "s2", name: "Siam Textiles", country: "Thailand", contact: "+66 89 442 1188", categories: ["Cosmetics", "Garments"], notes: "Negotiate Q2 pricing.", lastPurchase: "2026-02-19", totalSpend: 220_000 },
  { id: "s3", name: "Bombay Silk Co.", country: "India", contact: "+91 98 1102 9844", categories: ["Wedding Lace", "Fabrics"], notes: "Premium-only orders.", lastPurchase: "2026-03-10", totalSpend: 168_000 },
  { id: "s4", name: "Guangzhou Exports", country: "China", contact: "+86 138 1100 2233", categories: ["Accessories", "Undergarments"], notes: "Bulk-only, MOQ 200.", lastPurchase: "2026-04-12", totalSpend: 305_000 },
  { id: "s5", name: "Istanbul Lace", country: "Turkey", contact: "+90 532 778 4521", categories: ["Wedding Lace"], notes: "Seasonal capacity tight.", lastPurchase: "2025-11-22", totalSpend: 98_000 },
];

export interface Category {
  id: string;
  name: string;
  recommendedRatio: number;
  riskLevel: "Low" | "Medium" | "High";
  notes: string;
}
export const categories: Category[] = [
  { id: "c1", name: "Fabrics", recommendedRatio: 28, riskLevel: "Low", notes: "Core category, steady demand." },
  { id: "c2", name: "Wedding Lace", recommendedRatio: 18, riskLevel: "Medium", notes: "Seasonal — wedding months." },
  { id: "c3", name: "Perfumes", recommendedRatio: 15, riskLevel: "Medium", notes: "Watch shelf-life on bulk orders." },
  { id: "c4", name: "Accessories", recommendedRatio: 12, riskLevel: "Low", notes: "" },
  { id: "c5", name: "Garments", recommendedRatio: 10, riskLevel: "Medium", notes: "Style cycle short." },
  { id: "c6", name: "Cosmetics", recommendedRatio: 10, riskLevel: "High", notes: "Expiry monitoring required." },
  { id: "c7", name: "Undergarments", recommendedRatio: 7, riskLevel: "Low", notes: "" },
];

export interface Invoice {
  id: string;
  number: string;
  country: string;
  trip: string;
  supplier: string;
  currency: string;
  total: number;
  rate: number;
  cofPct: number;
  landedCost: number;
  category: string;
}
export const invoices: Invoice[] = [
  { id: "i1", number: "INV-2026-0118", country: "Dubai", trip: "DXB #1", supplier: "Al Noor Trading", currency: "AED", total: 96_400, rate: 4.21, cofPct: 6, landedCost: 430_240, category: "Fabrics" },
  { id: "i2", number: "INV-2026-0119", country: "Dubai", trip: "DXB #1", supplier: "Al Noor Trading", currency: "AED", total: 42_800, rate: 4.21, cofPct: 6, landedCost: 191_020, category: "Perfumes" },
  { id: "i3", number: "INV-2026-0220", country: "Thailand", trip: "BKK #1", supplier: "Siam Textiles", currency: "THB", total: 1_120_000, rate: 0.44, cofPct: 8, landedCost: 532_224, category: "Cosmetics" },
  { id: "i4", number: "INV-2026-0312", country: "India", trip: "DEL #1", supplier: "Bombay Silk Co.", currency: "INR", total: 4_280_000, rate: 0.185, cofPct: 7, landedCost: 847_106, category: "Wedding Lace" },
  { id: "i5", number: "INV-2026-0414", country: "China", trip: "CAN #1", supplier: "Guangzhou Exports", currency: "CNY", total: 138_000, rate: 2.18, cofPct: 9, landedCost: 327_953, category: "Accessories" },
];

export interface CalendarEvent {
  id: string;
  title: string;
  lane: "Academic" | "Religious" | "Retail" | "Trip";
  start: string;
  end: string;
  country?: string;
  status?: "Aligned" | "Late ETA" | "Watch";
}
export const calendarEvents: CalendarEvent[] = [
  { id: "e1", title: "Ramadan", lane: "Religious", start: "2026-02-17", end: "2026-03-18" },
  { id: "e2", title: "Eid al-Fitr", lane: "Religious", start: "2026-03-19", end: "2026-03-21" },
  { id: "e3", title: "Eid al-Adha", lane: "Religious", start: "2026-05-26", end: "2026-05-28" },
  { id: "e4", title: "School Reopening", lane: "Academic", start: "2026-01-12", end: "2026-01-12" },
  { id: "e5", title: "School Leave", lane: "Academic", start: "2026-06-01", end: "2026-07-31" },
  { id: "e6", title: "Wedding Season", lane: "Retail", start: "2026-04-01", end: "2026-06-30" },
  { id: "e7", title: "Year End Demand", lane: "Retail", start: "2026-11-15", end: "2026-12-31" },
  { id: "t1", title: "DXB #1 · Jan 10–18", lane: "Trip", start: "2026-01-10", end: "2026-01-18", country: "Dubai", status: "Aligned" },
  { id: "t2", title: "BKK #1 · Feb 14–20", lane: "Trip", start: "2026-02-14", end: "2026-02-20", country: "Thailand", status: "Watch" },
  { id: "t3", title: "DEL #1 · Mar 5–12", lane: "Trip", start: "2026-03-05", end: "2026-03-12", country: "India", status: "Aligned" },
  { id: "t4", title: "CAN #1 · Apr 2–14", lane: "Trip", start: "2026-04-02", end: "2026-04-14", country: "China", status: "Late ETA" },
  { id: "t5", title: "DXB #3 · Jun 12–20", lane: "Trip", start: "2026-06-12", end: "2026-06-20", country: "Dubai", status: "Watch" },
];

export interface RateHistory {
  id: string;
  field: string;
  oldValue: string;
  newValue: string;
  updatedBy: string;
  updatedAt: string;
  effectiveFrom: string;
  reason: string;
}
export const currentRates = {
  AED: 4.21, INR: 0.185, CNY: 2.18, USD_MVR: 15.42, COF: 7,
};
export const rateHistory: RateHistory[] = [
  { id: "r1", field: "AED Rate", oldValue: "4.18", newValue: "4.21", updatedBy: "Office · N. Saeed", updatedAt: "2026-01-15", effectiveFrom: "2026-01-15", reason: "Monthly central bank update" },
  { id: "r2", field: "COF %", oldValue: "6%", newValue: "7%", updatedBy: "Office · N. Saeed", updatedAt: "2026-01-02", effectiveFrom: "2026-01-01", reason: "Freight surcharge Q1" },
  { id: "r3", field: "CNY Rate", oldValue: "2.15", newValue: "2.18", updatedBy: "Office · R. Latheef", updatedAt: "2025-12-18", effectiveFrom: "2025-12-20", reason: "Quarterly revision" },
];

export interface Staff {
  id: string;
  name: string;
  role: "Master" | "Shop Manager" | "Office" | "Purchase Manager";
  email: string;
  status: "Active" | "Inactive";
}
export const staff: Staff[] = [
  { id: "u1", name: "Ibrahim Waheed", role: "Master", email: "ibrahim@purchasedesk.app", status: "Active" },
  { id: "u2", name: "Aisha Rahman", role: "Purchase Manager", email: "aisha@purchasedesk.app", status: "Active" },
  { id: "u3", name: "Mohamed Sameer", role: "Purchase Manager", email: "sameer@purchasedesk.app", status: "Active" },
  { id: "u4", name: "Nashwa Saeed", role: "Office", email: "nashwa@purchasedesk.app", status: "Active" },
  { id: "u5", name: "Hawwa Manike", role: "Shop Manager", email: "hawwa@purchasedesk.app", status: "Active" },
];

export const currency = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);
