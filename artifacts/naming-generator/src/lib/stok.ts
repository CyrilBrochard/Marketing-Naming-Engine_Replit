import type { JourneyDraft, OneShotDraft, FormMode } from "./reverseNaming";

const STORAGE_KEY = "crm-naming-stok-v1";
const HANDOFF_KEY = "crm-naming-stok-handoff-v1";

export type StokItem = {
  id: string;
  label: string;
  mode: FormMode;
  draft: JourneyDraft | OneShotDraft;
  preview: string;
  resultsPreview: { campaignName: string; sample: string };
  savedAt: number;
};

export type StokFolder = {
  id: string;
  name: string;
  createdAt: number;
  items: StokItem[];
};

export type StokState = { folders: StokFolder[] };

function uid(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function sanitizeItem(raw: unknown): StokItem | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  if (typeof r.label !== "string") return null;
  if (r.mode !== "journey" && r.mode !== "oneshot") return null;
  if (!r.draft || typeof r.draft !== "object") return null;
  const rp = r.resultsPreview as Record<string, unknown> | undefined;
  return {
    id: typeof r.id === "string" ? r.id : uid(),
    label: r.label,
    mode: r.mode,
    draft: r.draft as JourneyDraft | OneShotDraft,
    preview: typeof r.preview === "string" ? r.preview : "",
    resultsPreview: {
      campaignName: typeof rp?.campaignName === "string" ? rp.campaignName : "",
      sample: typeof rp?.sample === "string" ? rp.sample : "",
    },
    savedAt: typeof r.savedAt === "number" ? r.savedAt : Date.now(),
  };
}

function sanitizeFolder(raw: unknown): StokFolder | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  if (typeof r.name !== "string") return null;
  const items = Array.isArray(r.items)
    ? (r.items.map(sanitizeItem).filter(Boolean) as StokItem[])
    : [];
  return {
    id: typeof r.id === "string" ? r.id : uid(),
    name: r.name,
    createdAt: typeof r.createdAt === "number" ? r.createdAt : Date.now(),
    items,
  };
}

export function sanitizeStok(raw: unknown): StokState {
  if (!raw || typeof raw !== "object") return { folders: [] };
  const r = raw as Record<string, unknown>;
  if (!Array.isArray(r.folders)) return { folders: [] };
  return { folders: r.folders.map(sanitizeFolder).filter(Boolean) as StokFolder[] };
}

export function loadStok(): StokState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { folders: [] };
    return sanitizeStok(JSON.parse(raw));
  } catch {
    return { folders: [] };
  }
}

export function saveStok(state: StokState): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function createFolder(state: StokState, name: string): StokState {
  const trimmed = name.trim();
  if (!trimmed) return state;
  const next = {
    folders: [
      ...state.folders,
      { id: uid(), name: trimmed, createdAt: Date.now(), items: [] },
    ],
  };
  saveStok(next);
  return next;
}

export function deleteFolder(state: StokState, folderId: string): StokState {
  const next = { folders: state.folders.filter((f) => f.id !== folderId) };
  saveStok(next);
  return next;
}

export function renameFolder(state: StokState, folderId: string, name: string): StokState {
  const trimmed = name.trim();
  if (!trimmed) return state;
  const next = {
    folders: state.folders.map((f) => (f.id === folderId ? { ...f, name: trimmed } : f)),
  };
  saveStok(next);
  return next;
}

export function saveItem(
  state: StokState,
  folderId: string,
  item: Omit<StokItem, "id" | "savedAt">
): StokState {
  const next = {
    folders: state.folders.map((f) =>
      f.id === folderId
        ? { ...f, items: [{ ...item, id: uid(), savedAt: Date.now() }, ...f.items] }
        : f
    ),
  };
  saveStok(next);
  return next;
}

export function deleteItem(state: StokState, folderId: string, itemId: string): StokState {
  const next = {
    folders: state.folders.map((f) =>
      f.id === folderId ? { ...f, items: f.items.filter((i) => i.id !== itemId) } : f
    ),
  };
  saveStok(next);
  return next;
}

export type Handoff = { mode: FormMode; draft: JourneyDraft | OneShotDraft };

export function setHandoff(payload: Handoff): void {
  sessionStorage.setItem(HANDOFF_KEY, JSON.stringify(payload));
}

export function consumeHandoff(): Handoff | null {
  try {
    const raw = sessionStorage.getItem(HANDOFF_KEY);
    if (!raw) return null;
    sessionStorage.removeItem(HANDOFF_KEY);
    return JSON.parse(raw);
  } catch {
    return null;
  }
}
