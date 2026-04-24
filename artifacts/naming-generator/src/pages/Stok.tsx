import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import {
  loadStok, saveStok, createFolder, deleteFolder, renameFolder,
  deleteItem, setHandoff, sanitizeStok,
} from "@/lib/stok";
import type { StokState, StokFolder, StokItem } from "@/lib/stok";
import type { JourneyDraft, OneShotDraft } from "@/lib/reverseNaming";

function fmtDate(ts: number): string {
  const d = new Date(ts);
  return d.toLocaleDateString("fr-FR", { day: "2-digit", month: "short", year: "numeric" })
    + " · " + d.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
}

export default function Stok() {
  const [, setLocation] = useLocation();
  const [state, setState] = useState<StokState>({ folders: [] });
  const [activeFolderId, setActiveFolderId] = useState<string | null>(null);
  const [newFolder, setNewFolder] = useState("");
  const [renaming, setRenaming] = useState<{ id: string; value: string } | null>(null);

  useEffect(() => {
    const s = loadStok();
    setState(s);
    if (s.folders.length > 0 && !activeFolderId) setActiveFolderId(s.folders[0].id);
  }, []);

  const handleCreate = () => {
    if (!newFolder.trim()) return;
    const next = createFolder(state, newFolder);
    setState(next);
    setNewFolder("");
    if (next.folders.length > 0) setActiveFolderId(next.folders[next.folders.length - 1].id);
  };

  const handleDeleteFolder = (id: string) => {
    if (!confirm("Supprimer ce dossier et tous ses éléments ?")) return;
    const next = deleteFolder(state, id);
    setState(next);
    if (activeFolderId === id) {
      setActiveFolderId(next.folders[0]?.id ?? null);
    }
  };

  const handleRename = (id: string) => {
    if (!renaming || renaming.id !== id) return;
    const next = renameFolder(state, id, renaming.value);
    setState(next);
    setRenaming(null);
  };

  const handleDeleteItem = (folderId: string, itemId: string) => {
    if (!confirm("Supprimer ce résultat ?")) return;
    const next = deleteItem(state, folderId, itemId);
    setState(next);
  };

  const handleLoad = (item: StokItem) => {
    setHandoff({ mode: item.mode, draft: item.draft as JourneyDraft | OneShotDraft });
    setLocation("/");
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `stok-export-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    file.text().then((txt) => {
      try {
        const parsed = JSON.parse(txt);
        const clean = sanitizeStok(parsed);
        if (clean.folders.length === 0 && (!parsed || !Array.isArray(parsed.folders))) {
          alert("Fichier invalide");
          return;
        }
        saveStok(clean);
        setState(clean);
        setActiveFolderId(clean.folders[0]?.id ?? null);
      } catch {
        alert("Fichier invalide");
      }
    });
    e.target.value = "";
  };

  const activeFolder: StokFolder | undefined = state.folders.find((f) => f.id === activeFolderId);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Top nav */}
      <div className="border-b border-gray-100 bg-white shadow-xs">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shadow-sm">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          <div className="flex-1">
            <h1 className="text-base font-bold text-gray-900 leading-none">CRM Naming Generator</h1>
            <p className="text-[11px] text-gray-400 mt-0.5">Nomenclature standardisée pour les assets CRM</p>
          </div>
          <nav className="flex items-center gap-1 bg-gray-100 rounded-xl p-1">
            <button onClick={() => setLocation("/")} className="px-3 py-1.5 rounded-lg text-xs font-semibold text-gray-500 hover:text-gray-700">
              Générateur
            </button>
            <button className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white text-indigo-700 shadow-sm">
              StoK
            </button>
          </nav>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-bold text-gray-900">StoK — Stockage des résultats</h2>
            <p className="text-xs text-gray-400 mt-0.5">Organisez vos générations en dossiers et rechargez-les en un clic</p>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={handleExport} className="text-xs px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-gray-600 hover:border-indigo-300 hover:text-indigo-600 transition-all">
              Exporter
            </button>
            <label className="text-xs px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-gray-600 hover:border-indigo-300 hover:text-indigo-600 transition-all cursor-pointer">
              Importer
              <input type="file" accept="application/json" onChange={handleImport} className="hidden" />
            </label>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Folders sidebar */}
          <div className="lg:col-span-1 space-y-3">
            <div className="bg-white rounded-xl border border-gray-100 shadow-xs p-3">
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2 px-1">Nouveau dossier</p>
              <div className="flex gap-1.5">
                <input
                  type="text"
                  value={newFolder}
                  onChange={(e) => setNewFolder(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleCreate()}
                  placeholder="ex: Q2 2026"
                  className="flex-1 min-w-0 bg-gray-50 border border-gray-100 rounded-lg px-2 py-1.5 text-xs text-gray-800 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-200 focus:border-indigo-300 transition-all"
                />
                <button onClick={handleCreate} className="px-2.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-colors">
                  +
                </button>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-100 shadow-xs overflow-hidden">
              {state.folders.length === 0 ? (
                <p className="text-xs text-gray-400 px-4 py-6 text-center">Aucun dossier</p>
              ) : (
                state.folders.map((f) => (
                  <div key={f.id} className={`group border-b border-gray-50 last:border-b-0 ${activeFolderId === f.id ? "bg-indigo-50/40" : "hover:bg-gray-50"}`}>
                    <div className="flex items-center px-3 py-2.5">
                      {renaming?.id === f.id ? (
                        <input
                          autoFocus
                          value={renaming.value}
                          onChange={(e) => setRenaming({ ...renaming, value: e.target.value })}
                          onBlur={() => handleRename(f.id)}
                          onKeyDown={(e) => e.key === "Enter" && handleRename(f.id)}
                          className="flex-1 bg-white border border-indigo-300 rounded px-1.5 py-0.5 text-xs"
                        />
                      ) : (
                        <button onClick={() => setActiveFolderId(f.id)} className="flex-1 text-left flex items-center gap-2 min-w-0">
                          <span className="text-sm">📁</span>
                          <span className={`text-xs font-semibold truncate ${activeFolderId === f.id ? "text-indigo-700" : "text-gray-700"}`}>{f.name}</span>
                          <span className="text-[10px] text-gray-400 ml-auto flex-shrink-0">{f.items.length}</span>
                        </button>
                      )}
                      <div className="opacity-0 group-hover:opacity-100 flex gap-0.5 ml-1">
                        <button onClick={() => setRenaming({ id: f.id, value: f.name })} className="text-[10px] px-1.5 py-0.5 rounded text-gray-400 hover:text-indigo-600 hover:bg-white" title="Renommer">✎</button>
                        <button onClick={() => handleDeleteFolder(f.id)} className="text-[10px] px-1.5 py-0.5 rounded text-gray-400 hover:text-rose-600 hover:bg-white" title="Supprimer">×</button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Items panel */}
          <div className="lg:col-span-3">
            {!activeFolder ? (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-xs p-12 text-center">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center mx-auto mb-3">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-indigo-400">
                    <path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z" />
                  </svg>
                </div>
                <p className="text-sm font-medium text-gray-600">Aucun dossier sélectionné</p>
                <p className="text-xs text-gray-400 mt-1">Créez un dossier pour commencer à stocker vos générations</p>
              </div>
            ) : activeFolder.items.length === 0 ? (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-xs p-12 text-center">
                <p className="text-sm font-medium text-gray-600">Dossier vide</p>
                <p className="text-xs text-gray-400 mt-1 mb-4">Allez dans le générateur, complétez le formulaire, puis cliquez sur « Sauver dans StoK »</p>
                <button onClick={() => setLocation("/")} className="text-xs px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition-colors">
                  Aller au générateur
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="flex items-center justify-between mb-3 px-1">
                  <h3 className="text-sm font-semibold text-gray-700">{activeFolder.name}</h3>
                  <span className="text-[11px] text-gray-400">{activeFolder.items.length} élément{activeFolder.items.length > 1 ? "s" : ""}</span>
                </div>
                {activeFolder.items.map((item) => (
                  <div key={item.id} className="bg-white rounded-xl border border-gray-100 shadow-xs p-4 hover:border-indigo-200 hover:shadow-sm transition-all group">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`text-[9px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded ${item.mode === "journey" ? "bg-indigo-100 text-indigo-700" : "bg-amber-100 text-amber-700"}`}>
                            {item.mode === "journey" ? "Journey" : "One Shot"}
                          </span>
                          <p className="text-sm font-semibold text-gray-800 truncate">{item.label}</p>
                        </div>
                        <p className="text-[11px] text-gray-400">{fmtDate(item.savedAt)}</p>
                      </div>
                      <div className="flex gap-1.5 flex-shrink-0">
                        <button onClick={() => handleLoad(item)} className="text-xs px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition-colors">
                          Charger
                        </button>
                        <button onClick={() => handleDeleteItem(activeFolder.id, item.id)} className="text-xs px-2 py-1.5 rounded-lg text-gray-400 hover:text-rose-600 hover:bg-rose-50 transition-colors opacity-0 group-hover:opacity-100">
                          ×
                        </button>
                      </div>
                    </div>
                    <div className="bg-gray-50 rounded-lg px-3 py-2 mt-2 space-y-1">
                      <p className="font-mono text-[11px] text-gray-700 break-all">
                        <span className="text-gray-400 uppercase tracking-widest text-[9px] mr-2">Campaign</span>{item.resultsPreview.campaignName}
                      </p>
                      <p className="font-mono text-[11px] text-gray-500 break-all">
                        <span className="text-gray-400 uppercase tracking-widest text-[9px] mr-2">Asset</span>{item.resultsPreview.sample}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
