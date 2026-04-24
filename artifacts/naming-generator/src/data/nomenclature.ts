export type NomenclatureOption = {
  value: string;
  label: string;
  englishLabel?: string;
};

export const BRANDS: NomenclatureOption[] = [
  { value: "VK", label: "VK – Vosker", englishLabel: "Vosker" },
  { value: "SP", label: "SP – Spypoint", englishLabel: "Spypoint" },
];

export const DELIVERY_TYPES: NomenclatureOption[] = [
  { value: "AUT", label: "AUT – Journey", englishLabel: "Automation" },
  { value: "OS", label: "OS – One Shot", englishLabel: "One_Shot" },
  { value: "TRX", label: "TRX – Transactionnel", englishLabel: "Transactional" },
];

export const INITIATIVES: NomenclatureOption[] = [
  { value: "CACT", label: "CACT – Camera Activation", englishLabel: "Camera_Activation" },
  { value: "IC", label: "IC – Insiders Club", englishLabel: "Insiders_Club" },
  { value: "SUBR", label: "SUBR – Subscription", englishLabel: "Subscription" },
  { value: "MCL", label: "MCL – Multi-cam License", englishLabel: "Multi_Cam_License" },
  { value: "CO", label: "CO – Custom", englishLabel: "Custom" },
];

export const TOUCHPOINTS: NomenclatureOption[] = [
  { value: "100", label: "100 – Étape 1", englishLabel: "Step_1" },
  { value: "101", label: "101", englishLabel: "101" },
  { value: "102", label: "102", englishLabel: "102" },
  { value: "200", label: "200 – Étape 2", englishLabel: "Step_2" },
  { value: "201", label: "201", englishLabel: "201" },
  { value: "202", label: "202", englishLabel: "202" },
  { value: "300", label: "300 – Étape 3", englishLabel: "Step_3" },
];

export const OBJECTIVES: NomenclatureOption[] = [
  { value: "ACQ", label: "ACQ – Acquisition (nouveau client)", englishLabel: "Acquisition" },
  { value: "ONB", label: "ONB – Activation / Onboarding (première valeur)", englishLabel: "Activation_Onboarding" },
  { value: "ENG", label: "ENG – Engagement (réactivation usage)", englishLabel: "Engagement" },
  { value: "RET", label: "RET – Retention (fidélisation)", englishLabel: "Retention" },
  { value: "REV", label: "REV – Revenue Growth (augmentation panier)", englishLabel: "Revenue_Growth" },
  { value: "UPS", label: "UPS – Upsell (upgrade produit)", englishLabel: "Upsell" },
  { value: "XSL", label: "XSL – Cross-sell (produits complémentaires)", englishLabel: "Cross_Sell" },
  { value: "WIN", label: "WIN – Winback (récupération clients perdus)", englishLabel: "Winback" },
  { value: "CHP", label: "CHP – Churn Prevention (réduction attrition)", englishLabel: "Churn_Prevention" },
  { value: "LOY", label: "LOY – Loyalty (programme fidélité)", englishLabel: "Loyalty" },
  { value: "REA", label: "REA – Reactivation (inactifs)", englishLabel: "Reactivation" },
];

export const CHANNELS: NomenclatureOption[] = [
  { value: "EM", label: "EM – Email", englishLabel: "Email" },
  { value: "SMS", label: "SMS – SMS", englishLabel: "SMS" },
  { value: "PS", label: "PS – Push", englishLabel: "Push" },
  { value: "IA", label: "IA – In-App", englishLabel: "In_App" },
  { value: "IB", label: "IB – Inbox", englishLabel: "Inbox" },
  { value: "LP", label: "LP – Landing Page", englishLabel: "Landing_Page" },
  { value: "AD", label: "AD – Ad Audience", englishLabel: "Ad_Audience" },
];

export const REGIONS: NomenclatureOption[] = [
  { value: "NA", label: "NA – Amérique du Nord", englishLabel: "North_America" },
  { value: "EMEA", label: "EMEA – Europe", englishLabel: "Europe" },
];

export type CountryEntry = NomenclatureOption & {
  regions: string[];
  languages: string[];
};

export const COUNTRIES: CountryEntry[] = [
  { value: "CA", label: "CA – Canada", englishLabel: "Canada", regions: ["NA"], languages: ["EN", "FR"] },
  { value: "US", label: "US – États-Unis", englishLabel: "United_States", regions: ["NA"], languages: ["EN", "FR"] },
  { value: "UK", label: "UK – Royaume-Uni", englishLabel: "United_Kingdom", regions: ["EMEA"], languages: ["EN"] },
  { value: "FR", label: "FR – France", englishLabel: "France", regions: ["EMEA"], languages: ["FR", "EN"] },
  { value: "DE", label: "DE – Allemagne", englishLabel: "Germany", regions: ["EMEA"], languages: ["DE", "EN"] },
  { value: "SP", label: "SP – Espagne", englishLabel: "Spain", regions: ["EMEA"], languages: ["ES", "EN"] },
  { value: "IT", label: "IT – Italie", englishLabel: "Italy", regions: ["EMEA"], languages: ["IT", "EN"] },
];

export type LanguageEntry = NomenclatureOption & { regions: string[] };

export const LANGUAGES: LanguageEntry[] = [
  { value: "EN", label: "EN – Anglais", englishLabel: "English", regions: ["NA", "EMEA"] },
  { value: "FR", label: "FR – Français", englishLabel: "French", regions: ["NA", "EMEA"] },
  { value: "ES", label: "ES – Espagnol", englishLabel: "Spanish", regions: ["EMEA"] },
  { value: "DE", label: "DE – Allemand", englishLabel: "German", regions: ["EMEA"] },
  { value: "IT", label: "IT – Italien", englishLabel: "Italian", regions: ["EMEA"] },
];

export const SEGMENTS: NomenclatureOption[] = [
  { value: "B2C", label: "B2C – Business to Consumer", englishLabel: "B2C" },
  { value: "B2B", label: "B2B – Business to Business", englishLabel: "B2B" },
  { value: "IC", label: "IC – Insiders Club", englishLabel: "Insiders_Club" },
  { value: "Non_IC", label: "Non_IC – Non Insiders Club", englishLabel: "Non_Insiders_Club" },
  { value: "ProStaff", label: "ProStaff", englishLabel: "ProStaff" },
  { value: "List", label: "List", englishLabel: "List" },
  { value: "Leads", label: "Leads", englishLabel: "Leads" },
  { value: "WIBYCBI", label: "WIBYCBI", englishLabel: "WIBYCBI" },
];

export const PLANS: NomenclatureOption[] = [
  { value: "Camera", label: "Camera", englishLabel: "Camera" },
  { value: "Plan", label: "Plan", englishLabel: "Plan" },
  { value: "Accessory", label: "Accessory", englishLabel: "Accessory" },
  { value: "Blog", label: "Blog", englishLabel: "Blog" },
  { value: "MON", label: "MON – Monthly", englishLabel: "Monthly" },
  { value: "AP", label: "AP – Annual Plan", englishLabel: "Annual_Plan" },
];

export const PRODUCTS: NomenclatureOption[] = [
  { value: "Camera", label: "Camera", englishLabel: "Camera" },
  { value: "Plan", label: "Plan", englishLabel: "Plan" },
  { value: "Accessory", label: "Accessory", englishLabel: "Accessory" },
  { value: "Bundle", label: "Bundle", englishLabel: "Bundle" },
  { value: "Software", label: "Software", englishLabel: "Software" },
  { value: "License", label: "License", englishLabel: "License" },
];

export const VERSIONS: NomenclatureOption[] = [
  { value: "V1", label: "V1", englishLabel: "V1" },
  { value: "V2", label: "V2", englishLabel: "V2" },
  { value: "V3", label: "V3", englishLabel: "V3" },
];

export const TESTS: NomenclatureOption[] = [
  { value: "A", label: "A", englishLabel: "A" },
  { value: "B", label: "B", englishLabel: "B" },
  { value: "C", label: "C", englishLabel: "C" },
];

export const STEPS: NomenclatureOption[] = [
  { value: "S01", label: "S01", englishLabel: "S01" },
  { value: "S02", label: "S02", englishLabel: "S02" },
  { value: "S03", label: "S03", englishLabel: "S03" },
  { value: "S04", label: "S04", englishLabel: "S04" },
];

export const CAMPAIGN_TYPES: NomenclatureOption[] = [
  { value: "PRO", label: "PRO – Promotional Offer (promo commerciale)", englishLabel: "Promotional_Offer" },
  { value: "EDU", label: "EDU – Educational Content (contenu éducatif)", englishLabel: "Educational_Content" },
  { value: "SUR", label: "SUR – Survey (collecte feedback)", englishLabel: "Survey" },
  { value: "NPS", label: "NPS – NPS Campaign (mesure satisfaction)", englishLabel: "NPS_Campaign" },
  { value: "ANN", label: "ANN – Announcement (communication institutionnelle)", englishLabel: "Announcement" },
  { value: "LCH", label: "LCH – Product Launch (nouveau produit)", englishLabel: "Product_Launch" },
  { value: "EVT", label: "EVT – Event Invitation (événement)", englishLabel: "Event_Invitation" },
  { value: "TRE", label: "TRE – Transactional Enhancement (email transactionnel enrichi)", englishLabel: "Transactional_Enhancement" },
  { value: "NWL", label: "NWL – Newsletter (contenu récurrent)", englishLabel: "Newsletter" },
  { value: "BHV", label: "BHV – Behavioral Trigger (automation comportementale)", englishLabel: "Behavioral_Trigger" },
];

export function getCountryRegion(countryValue: string): string {
  const c = COUNTRIES.find((c) => c.value === countryValue);
  return c?.regions[0] ?? "";
}

export function getCountryLanguages(countryValue: string): string[] {
  const c = COUNTRIES.find((c) => c.value === countryValue);
  return c?.languages ?? [];
}

export function getFullTerm(value: string, options: NomenclatureOption[]): string {
  const opt = options.find((o) => o.value === value);
  if (!opt) return value;
  if (opt.englishLabel) return opt.englishLabel.replace(/\s+/g, "_");
  const sep = " – ";
  const idx = opt.label.indexOf(sep);
  if (idx >= 0) {
    return opt.label.substring(idx + sep.length).replace(/\s+/g, "_");
  }
  return opt.label.replace(/\s+/g, "_");
}
