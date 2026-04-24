import {
  BRANDS, DELIVERY_TYPES, INITIATIVES, TOUCHPOINTS, OBJECTIVES, CHANNELS,
  REGIONS, COUNTRIES, LANGUAGES, SEGMENTS, PLANS, PRODUCTS, VERSIONS, TESTS,
  STEPS, CAMPAIGN_TYPES,
} from "@/data/nomenclature";
import type { NomenclatureOption } from "@/data/nomenclature";

export type FormMode = "journey" | "oneshot";

export type JourneyDraft = {
  brand: string; deliveryType: string; initiative: string; touchpoint: string;
  objective: string; channel: string; regions: string[]; countries: string[];
  languages: string[]; segments: string[]; plan: string; version: string; test: string; step: string;
};

export type OneShotDraft = {
  brand: string; deliveryType: string; campaignPeriod: string; campaignType: string;
  campaignName: string; campaignNumber: string; objective: string; channel: string;
  regions: string[]; countries: string[]; languages: string[]; segments: string[];
  product: string; version: string; test: string; step: string;
};

export type ParsedResult =
  | { ok: true; mode: "journey"; draft: JourneyDraft; matched: number; total: number; warnings: string[] }
  | { ok: true; mode: "oneshot"; draft: OneShotDraft; matched: number; total: number; warnings: string[] }
  | { ok: false; error: string };

const has = (list: NomenclatureOption[], v: string) => list.some((o) => o.value === v);

const PERIOD_RE = /^(\d{2})?(\d{2})(\d{4})$/;

export function emptyJourney(): JourneyDraft {
  return {
    brand: "", deliveryType: "", initiative: "", touchpoint: "", objective: "",
    channel: "", regions: [], countries: [], languages: [], segments: [],
    plan: "", version: "", test: "", step: "",
  };
}

export function emptyOneShot(): OneShotDraft {
  return {
    brand: "", deliveryType: "OS", campaignPeriod: "", campaignType: "",
    campaignName: "", campaignNumber: "", objective: "", channel: "",
    regions: [], countries: [], languages: [], segments: [],
    product: "", version: "", test: "", step: "",
  };
}

export function parseName(input: string): ParsedResult {
  const raw = input.trim();
  if (!raw) return { ok: false, error: "Champ vide" };
  const tokens = raw.split("_").filter((t) => t.length > 0);
  if (tokens.length < 2) return { ok: false, error: "Format non reconnu (au moins Brand_Type attendu)" };

  if (!has(BRANDS, tokens[0])) {
    return { ok: false, error: `Brand inconnu : "${tokens[0]}"` };
  }
  if (!has(DELIVERY_TYPES, tokens[1])) {
    return { ok: false, error: `Delivery Type inconnu : "${tokens[1]}"` };
  }

  const mode: FormMode = tokens[1] === "AUT" ? "journey" : "oneshot";
  const warnings: string[] = [];
  let matched = 2;

  if (mode === "journey") {
    const d = emptyJourney();
    d.brand = tokens[0];
    d.deliveryType = tokens[1];
    let i = 2;
    if (i < tokens.length && has(INITIATIVES, tokens[i])) { d.initiative = tokens[i++]; matched++; }
    if (i < tokens.length && has(TOUCHPOINTS, tokens[i])) { d.touchpoint = tokens[i++]; matched++; }
    if (i < tokens.length && has(OBJECTIVES, tokens[i])) { d.objective = tokens[i++]; matched++; }
    if (i < tokens.length && has(CHANNELS, tokens[i])) { d.channel = tokens[i++]; matched++; }
    if (i < tokens.length && has(REGIONS, tokens[i])) { d.regions = [tokens[i++]]; matched++; }
    if (i < tokens.length && has(COUNTRIES, tokens[i])) { d.countries = [tokens[i++]]; matched++; }
    if (i < tokens.length && has(LANGUAGES, tokens[i])) { d.languages = [tokens[i++]]; matched++; }
    while (i < tokens.length) {
      const t = tokens[i];
      if (has(SEGMENTS, t) && d.segments.length === 0) { d.segments = [t]; matched++; }
      else if (has(PLANS, t) && !d.plan) { d.plan = t; matched++; }
      else if (has(VERSIONS, t) && !d.version) { d.version = t; matched++; }
      else if (has(TESTS, t) && !d.test) { d.test = t; matched++; }
      else if (has(STEPS, t) && !d.step) { d.step = t; matched++; }
      else warnings.push(`Token ignoré : "${t}"`);
      i++;
    }
    return { ok: true, mode, draft: d, matched, total: tokens.length, warnings };
  }

  const d = emptyOneShot();
  d.brand = tokens[0];
  d.deliveryType = tokens[1];
  let i = 2;
  if (i < tokens.length && PERIOD_RE.test(tokens[i])) { d.campaignPeriod = tokens[i++]; matched++; }
  if (i < tokens.length && has(CAMPAIGN_TYPES, tokens[i])) { d.campaignType = tokens[i++]; matched++; }
  if (
    i < tokens.length &&
    !has(OBJECTIVES, tokens[i]) &&
    !has(CHANNELS, tokens[i]) &&
    !has(REGIONS, tokens[i]) &&
    !/^\d+$/.test(tokens[i])
  ) {
    d.campaignName = tokens[i++];
    matched++;
  }
  if (i < tokens.length && /^\d+$/.test(tokens[i]) && !PERIOD_RE.test(tokens[i])) {
    d.campaignNumber = tokens[i++];
    matched++;
  }
  if (i < tokens.length && has(OBJECTIVES, tokens[i])) { d.objective = tokens[i++]; matched++; }
  if (i < tokens.length && has(CHANNELS, tokens[i])) { d.channel = tokens[i++]; matched++; }
  if (i < tokens.length && has(REGIONS, tokens[i])) { d.regions = [tokens[i++]]; matched++; }
  if (i < tokens.length && has(COUNTRIES, tokens[i])) { d.countries = [tokens[i++]]; matched++; }
  if (i < tokens.length && has(LANGUAGES, tokens[i])) { d.languages = [tokens[i++]]; matched++; }
  while (i < tokens.length) {
    const t = tokens[i];
    if (has(SEGMENTS, t) && d.segments.length === 0) { d.segments = [t]; matched++; }
    else if (has(PRODUCTS, t) && !d.product) { d.product = t; matched++; }
    else if (has(VERSIONS, t) && !d.version) { d.version = t; matched++; }
    else if (has(TESTS, t) && !d.test) { d.test = t; matched++; }
    else if (has(STEPS, t) && !d.step) { d.step = t; matched++; }
    else if (/^\d+$/.test(t) && !d.campaignNumber) { d.campaignNumber = t; matched++; }
    else warnings.push(`Token ignoré : "${t}"`);
    i++;
  }
  return { ok: true, mode, draft: d, matched, total: tokens.length, warnings };
}
