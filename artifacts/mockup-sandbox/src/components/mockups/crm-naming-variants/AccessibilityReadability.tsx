import React, { useState, useMemo, useRef, useEffect } from "react";
import { Check, ChevronDown, Copy, CheckCircle2, AlertCircle } from "lucide-react";

const BRANDS = [
  { value: "VK", label: "VK – Vosker" },
  { value: "SP", label: "SP – Spypoint" },
];
const DELIVERY_TYPES = [
  { value: "AUT", label: "AUT – Journey (automatisé)" },
  { value: "TRX", label: "TRX – Transactionnel" },
];
const INITIATIVES = [
  { value: "CACT", label: "CACT – Camera Activation" },
  { value: "IC", label: "IC – Insiders Club" },
  { value: "SUBR", label: "SUBR – Subscription" },
  { value: "MCL", label: "MCL – Multi-cam License" },
  { value: "CO", label: "CO – Custom" },
];
const OBJECTIVES = [
  { value: "ACQ", label: "ACQ – Acquisition" },
  { value: "ONB", label: "ONB – Onboarding" },
  { value: "UPG", label: "UPG – Upsell" },
  { value: "PRM", label: "PRM – Promo" },
  { value: "XSL", label: "XSL – Cross-sell" },
  { value: "REN", label: "REN – Renewal" },
  { value: "WIN", label: "WIN – Winback" },
];
const CHANNELS = [
  { value: "EM", label: "EM – Email" },
  { value: "SMS", label: "SMS – SMS" },
  { value: "PS", label: "PS – Push" },
  { value: "IA", label: "IA – In-App" },
];
const REGIONS = [
  { value: "NA", label: "NA – Amérique du Nord" },
  { value: "EMEA", label: "EMEA – Europe / Moyen-Orient" },
  { value: "LATAM", label: "LATAM – Amérique Latine" },
];
const COUNTRIES = [
  { value: "CA", label: "CA – Canada", regions: ["NA"] },
  { value: "US", label: "US – États-Unis", regions: ["NA"] },
  { value: "UK", label: "UK – Royaume-Uni", regions: ["EMEA"] },
  { value: "FR", label: "FR – France", regions: ["EMEA"] },
  { value: "MX", label: "MX – Mexique", regions: ["LATAM"] },
];
const LANGUAGES = [
  { value: "EN", label: "EN – Anglais", regions: ["NA", "EMEA"] },
  { value: "FR", label: "FR – Français", regions: ["NA", "EMEA"] },
  { value: "ES", label: "ES – Espagnol", regions: ["LATAM", "EMEA"] },
];
const TOUCHPOINTS = [
  { value: "100", label: "100 – Étape 1" },
  { value: "200", label: "200 – Étape 2" },
  { value: "300", label: "300 – Étape 3" },
];
const SEGMENTS = [
  { value: "B2B", label: "B2B" },
  { value: "B2C", label: "B2C" },
  { value: "PROS", label: "PROS – Professionals" },
];
const PLANS = [{ value: "FY26", label: "FY26" }, { value: "Q1", label: "Q1" }, { value: "Q2", label: "Q2" }];
const VERSIONS = [{ value: "V1", label: "V1" }, { value: "V2", label: "V2" }];
const TESTS = [{ value: "A", label: "A" }, { value: "B", label: "B" }];
const STEPS = [{ value: "ST1", label: "ST1" }, { value: "ST2", label: "ST2" }];

// Helpers
const getLabel = (arr: any[], val: string) => arr.find((a) => a.value === val)?.label?.split(" – ")[1] || arr.find((a) => a.value === val)?.label || val;

const MultiSelect = ({ label, options, value, onChange, description, required }: any) => {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleOption = (opt: string) => {
    if (value.includes(opt)) {
      onChange(value.filter((v: string) => v !== opt));
    } else {
      onChange([...value, opt]);
    }
  };

  const selectedLabels = value.map((v: string) => options.find((o: any) => o.value === v)?.label.split(" – ")[0] || v);

  return (
    <div className="flex flex-col gap-2" ref={wrapperRef}>
      <label className="text-[13px] font-medium text-gray-700 flex items-center">
        {label} {required && <span className="text-red-600 ml-1 text-[14px] leading-none">*</span>}
      </label>
      <div className="relative">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={`w-full min-h-[44px] py-3.5 px-4 text-[14px] bg-white border border-gray-300 rounded-md text-left flex justify-between items-center transition-colors
            focus:outline-none focus:ring-0 focus:outline focus:outline-3 focus:outline-indigo-500 focus:border-transparent
            ${isOpen ? 'border-indigo-500 outline outline-3 outline-indigo-500' : 'hover:border-gray-400'}`}
        >
          <span className={`block truncate ${value.length === 0 ? 'text-gray-500' : 'text-gray-900'}`}>
            {value.length === 0 ? 'Sélectionner...' : selectedLabels.join(", ")}
          </span>
          <ChevronDown className="h-5 w-5 text-gray-500 flex-shrink-0" />
        </button>

        {isOpen && (
          <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-auto outline outline-1 outline-gray-200">
            <div className="p-1">
              {options.length === 0 ? (
                <div className="py-3 px-3 text-[14px] text-gray-500">Aucune option disponible</div>
              ) : (
                options.map((opt: any) => {
                  const isSelected = value.includes(opt.value);
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => toggleOption(opt.value)}
                      className={`w-full text-left py-3 px-3 flex items-center gap-3 text-[14px] rounded-sm transition-colors focus:bg-indigo-50 focus:outline-none
                        ${isSelected ? 'bg-indigo-50 text-indigo-900 font-medium' : 'text-gray-700 hover:bg-gray-50'}`}
                    >
                      <div className={`w-5 h-5 flex-shrink-0 border rounded-sm flex items-center justify-center transition-colors
                        ${isSelected ? 'bg-indigo-600 border-indigo-600' : 'border-gray-300 bg-white'}`}>
                        {isSelected && <Check className="h-3.5 w-3.5 text-white" />}
                      </div>
                      <span className="truncate">{opt.label}</span>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        )}
      </div>
      {description && <p className="text-[12px] text-gray-600">{description}</p>}
    </div>
  );
};

const SelectField = ({ label, options, value, onChange, description, required }: any) => {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-[13px] font-medium text-gray-700 flex items-center">
        {label} {required && <span className="text-red-600 ml-1 text-[14px] leading-none">*</span>}
      </label>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full min-h-[44px] py-3.5 px-4 text-[14px] bg-white border border-gray-300 rounded-md appearance-none transition-colors
            focus:outline-none focus:ring-0 focus:outline focus:outline-3 focus:outline-indigo-500 focus:border-transparent hover:border-gray-400
            ${value ? 'text-gray-900' : 'text-gray-500'}`}
        >
          <option value="" disabled hidden>Sélectionner...</option>
          {options.map((opt: any) => (
            <option key={opt.value} value={opt.value} className="text-gray-900">
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500 pointer-events-none" />
      </div>
      {description && <p className="text-[12px] text-gray-600">{description}</p>}
    </div>
  );
};


export function AccessibilityReadability() {
  const [mode, setMode] = useState<"journey" | "oneshot">("journey");
  
  // Required
  const [brand, setBrand] = useState("");
  const [deliveryType, setDeliveryType] = useState("");
  const [initiative, setInitiative] = useState("");
  const [objective, setObjective] = useState("");
  const [channel, setChannel] = useState("");
  
  // Geography
  const [regions, setRegions] = useState<string[]>([]);
  const [countries, setCountries] = useState<string[]>([]);
  const [languages, setLanguages] = useState<string[]>([]);
  
  // Optional
  const [touchpoint, setTouchpoint] = useState("");
  const [segment, setSegment] = useState("");
  const [plan, setPlan] = useState("");
  const [version, setVersion] = useState("");
  const [test, setTest] = useState("");
  const [step, setStep] = useState("");

  const [activeTab, setActiveTab] = useState<"name" | "code" | "asset_acro" | "asset_full">("name");
  const [copied, setCopied] = useState<string | null>(null);

  // Computed Options
  const availableCountries = useMemo(() => {
    if (regions.length === 0) return COUNTRIES;
    return COUNTRIES.filter(c => c.regions.some(r => regions.includes(r)));
  }, [regions]);

  const availableLanguages = useMemo(() => {
    if (regions.length === 0) return LANGUAGES;
    return LANGUAGES.filter(l => l.regions.some(r => regions.includes(r)));
  }, [regions]);

  // Generators
  const campaignName = useMemo(() => {
    return [brand, deliveryType, initiative, objective].filter(Boolean).join("_");
  }, [brand, deliveryType, initiative, objective]);

  const campaignCode = useMemo(() => {
     return [brand, deliveryType, initiative, touchpoint, objective, channel].filter(Boolean).join("_");
  }, [brand, deliveryType, initiative, touchpoint, objective, channel]);

  const assets = useMemo(() => {
    const list: string[] = [];
    const activeC = countries.length > 0 ? countries : [""];
    const activeL = languages.length > 0 ? languages : [""];
    const firstReg = regions[0] || "";

    activeC.forEach(c => {
      activeL.forEach(l => {
        const parts = [
          brand, deliveryType, initiative, touchpoint, objective, channel,
          firstReg, c, l, segment, plan, version, test, step
        ].filter(Boolean);
        if (parts.length > 0) {
          list.push(parts.join("_"));
        }
      });
    });
    return list.length > 0 ? list : ["(En attente de paramètres)"];
  }, [brand, deliveryType, initiative, touchpoint, objective, channel, regions, countries, languages, segment, plan, version, test, step]);

  const fullAssets = useMemo(() => {
    const list: string[] = [];
    const activeC = countries.length > 0 ? countries : [""];
    const activeL = languages.length > 0 ? languages : [""];
    const firstReg = regions[0] || "";

    activeC.forEach(c => {
      activeL.forEach(l => {
        const parts = [
          brand && getLabel(BRANDS, brand),
          deliveryType && getLabel(DELIVERY_TYPES, deliveryType),
          initiative && getLabel(INITIATIVES, initiative),
          touchpoint && getLabel(TOUCHPOINTS, touchpoint),
          objective && getLabel(OBJECTIVES, objective),
          channel && getLabel(CHANNELS, channel),
          firstReg && getLabel(REGIONS, firstReg),
          c && getLabel(COUNTRIES, c),
          l && getLabel(LANGUAGES, l),
          segment && getLabel(SEGMENTS, segment),
          plan && getLabel(PLANS, plan),
          version && getLabel(VERSIONS, version),
          test && getLabel(TESTS, test),
          step && getLabel(STEPS, step)
        ].filter(Boolean);
        if (parts.length > 0) {
          list.push(parts.join(" - "));
        }
      });
    });
    return list.length > 0 ? list : ["(En attente de paramètres)"];
  }, [brand, deliveryType, initiative, touchpoint, objective, channel, regions, countries, languages, segment, plan, version, test, step]);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleCopyAll = (texts: string[]) => {
    navigator.clipboard.writeText(texts.join("\\n"));
    setCopied("all");
    setTimeout(() => setCopied(null), 2000);
  };

  const getCurrentResults = () => {
    switch (activeTab) {
      case "name": return [campaignName || "(En attente)"];
      case "code": return [campaignCode || "(En attente)"];
      case "asset_acro": return assets;
      case "asset_full": return fullAssets;
    }
  };

  const currentLimit = activeTab === "name" ? 50 : activeTab === "code" ? 128 : activeTab === "asset_acro" ? 100 : null;
  const currentResults = getCurrentResults();

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-10 font-sans text-gray-900 flex justify-center">
      <div className="max-w-[1200px] w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* FORM COLUMN */}
        <div className="lg:col-span-7 space-y-8">
          
          <div className="bg-white border border-gray-300 rounded-xl overflow-hidden">
            {/* Mode Toggles - High Contrast */}
            <div className="flex border-b border-gray-300">
              <button
                className={`flex-1 py-4 px-6 text-[15px] font-semibold focus:outline-none focus:ring-0 focus:outline-3 focus:outline-indigo-500 focus:-outline-offset-2 transition-colors
                  ${mode === "journey" ? "bg-white text-indigo-700 border-b-4 border-indigo-700" : "bg-gray-100 text-gray-600 hover:bg-gray-200 border-b-4 border-transparent"}`}
                onClick={() => setMode("journey")}
              >
                Journey / CRM Automatisé
              </button>
              <button
                className={`flex-1 py-4 px-6 text-[15px] font-semibold focus:outline-none focus:ring-0 focus:outline-3 focus:outline-indigo-500 focus:-outline-offset-2 transition-colors
                  ${mode === "oneshot" ? "bg-white text-indigo-700 border-b-4 border-indigo-700" : "bg-gray-100 text-gray-600 hover:bg-gray-200 border-b-4 border-transparent"}`}
                onClick={() => setMode("oneshot")}
              >
                One Shot / Campagne
              </button>
            </div>

            <div className="p-8">
              
              {/* SECTION: Requis */}
              <div className="mb-10">
                <h2 className="text-[15px] font-semibold text-gray-800 mb-6 border-b border-gray-200 pb-2">Informations requises</h2>
                <div className="space-y-6">
                  <SelectField 
                    label="Marque (Brand)" 
                    required 
                    options={BRANDS} 
                    value={brand} 
                    onChange={setBrand} 
                    description="Identifie la marque principale de la campagne."
                  />
                  <SelectField 
                    label="Type de livraison" 
                    required 
                    options={DELIVERY_TYPES} 
                    value={deliveryType} 
                    onChange={setDeliveryType}
                  />
                  <SelectField 
                    label="Initiative" 
                    required 
                    options={INITIATIVES} 
                    value={initiative} 
                    onChange={setInitiative}
                  />
                  <SelectField 
                    label="Objectif" 
                    required 
                    options={OBJECTIVES} 
                    value={objective} 
                    onChange={setObjective}
                  />
                  <SelectField 
                    label="Canal (Channel)" 
                    required 
                    options={CHANNELS} 
                    value={channel} 
                    onChange={setChannel}
                  />
                </div>
              </div>

              {/* SECTION: Géographie */}
              <div className="mb-10">
                <h2 className="text-[15px] font-semibold text-gray-800 mt-8 mb-6 border-b border-gray-200 pb-2">Géographie</h2>
                <div className="space-y-6">
                  <MultiSelect 
                    label="Région" 
                    options={REGIONS} 
                    value={regions} 
                    onChange={(v: string[]) => { setRegions(v); setCountries([]); setLanguages([]); }} 
                    description="Filtrera les pays et langues disponibles."
                  />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <MultiSelect 
                      label="Pays" 
                      options={availableCountries} 
                      value={countries} 
                      onChange={setCountries} 
                    />
                    <MultiSelect 
                      label="Langue" 
                      options={availableLanguages} 
                      value={languages} 
                      onChange={setLanguages} 
                    />
                  </div>
                </div>
              </div>

              {/* SECTION: Optionnel */}
              <div>
                <div className="mt-8 mb-6 border-b border-gray-200 pb-2 flex items-center justify-between">
                  <h2 className="text-[15px] font-semibold text-gray-800">Paramètres additionnels</h2>
                  <span className="text-[13px] font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded">Optionnel</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <SelectField label="Point de contact (Touchpoint)" options={TOUCHPOINTS} value={touchpoint} onChange={setTouchpoint} />
                  <SelectField label="Segment" options={SEGMENTS} value={segment} onChange={setSegment} />
                  <SelectField label="Plan / Période" options={PLANS} value={plan} onChange={setPlan} />
                  <SelectField label="Version" options={VERSIONS} value={version} onChange={setVersion} />
                  <SelectField label="Test A/B" options={TESTS} value={test} onChange={setTest} />
                  <SelectField label="Étape (Step)" options={STEPS} value={step} onChange={setStep} />
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* RESULTS COLUMN */}
        <div className="lg:col-span-5 sticky top-10">
          <div className="bg-white border border-gray-300 rounded-xl overflow-hidden flex flex-col h-[calc(100vh-80px)] max-h-[800px]">
            
            {/* Format Banner - simplified */}
            <div className="bg-indigo-50 border-b border-indigo-100 px-6 py-4">
              <p className="text-[13px] font-semibold text-indigo-900 mb-1">Format actif</p>
              <p className="text-[12px] font-mono text-indigo-800 bg-indigo-100/50 p-2 rounded break-all border border-indigo-200/50">
                {activeTab === 'name' ? 'Brand_DeliveryType_Initiative_Objective' :
                 activeTab === 'code' ? 'Brand_DeliveryType_Initiative_Touchpoint_Objective_Channel' :
                 'Brand_Delivery_Init_Touch_Obj_Chan_Reg_Ctry_Lang_Seg_Plan_Ver_Test_Step'}
              </p>
            </div>

            {/* Results Tabs */}
            <div className="flex border-b border-gray-300 bg-gray-50 overflow-x-auto custom-scrollbar">
              {[
                { id: "name", label: "Campaign Name" },
                { id: "code", label: "Campaign Code" },
                { id: "asset_acro", label: "Asset (Acronymes)" },
                { id: "asset_full", label: "Asset (Complet)" }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`whitespace-nowrap py-3.5 px-4 text-[13px] font-semibold focus:outline-none focus:ring-0 focus:outline-3 focus:outline-indigo-500 focus:-outline-offset-2 transition-colors
                    ${activeTab === tab.id ? "bg-white text-indigo-700 border-t-2 border-indigo-700" : "text-gray-600 hover:bg-gray-200 border-t-2 border-transparent"}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Results List */}
            <div className="flex-1 overflow-y-auto p-6 bg-white space-y-6">
              {currentResults.map((result, idx) => {
                const isPlaceholder = result === "(En attente de paramètres)" || result === "(En attente)";
                const overLimit = currentLimit && result.length > currentLimit && !isPlaceholder;
                
                return (
                  <div key={idx} className="space-y-3">
                    <div className="flex justify-between items-start gap-4">
                      <div className={`flex-1 p-4 rounded-md border text-[13.5px] font-mono leading-[1.7] break-all
                        ${isPlaceholder ? 'bg-gray-50 text-gray-500 border-gray-200 italic' : 
                          overLimit ? 'bg-amber-50 border-amber-300 text-amber-900' : 'bg-gray-50 border-gray-300 text-gray-800'}`}>
                        {result}
                      </div>
                      {!isPlaceholder && (
                        <button
                          onClick={() => handleCopy(result, `res-${idx}`)}
                          className="flex-shrink-0 mt-1 p-2 text-indigo-600 hover:bg-indigo-50 rounded-md border border-transparent hover:border-indigo-200 transition-colors focus:outline-none focus:ring-0 focus:outline-3 focus:outline-indigo-500"
                          title="Copier"
                        >
                          {copied === `res-${idx}` ? <CheckCircle2 className="h-5 w-5 text-green-600" /> : <Copy className="h-5 w-5" />}
                        </button>
                      )}
                    </div>
                    
                    {!isPlaceholder && currentLimit && (
                      <div className={`flex items-center gap-2 text-[13px] font-medium ${overLimit ? 'text-amber-700 bg-amber-100 inline-flex px-2 py-1 rounded' : 'text-gray-600'}`}>
                        {overLimit && <AlertCircle className="h-4 w-4" />}
                        <span>{result.length} / {currentLimit} caractères</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Copy All Action */}
            <div className="p-6 border-t border-gray-300 bg-gray-50">
              <button
                onClick={() => handleCopyAll(currentResults)}
                disabled={currentResults[0] === "(En attente de paramètres)" || currentResults[0] === "(En attente)"}
                className="w-full h-11 bg-indigo-600 hover:bg-indigo-700 text-white text-[15px] font-semibold rounded-md flex items-center justify-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-0 focus:outline focus:outline-3 focus:outline-indigo-500 focus:outline-offset-2"
              >
                {copied === "all" ? (
                  <>
                    <CheckCircle2 className="h-5 w-5" />
                    Copié !
                  </>
                ) : (
                  <>
                    <Copy className="h-5 w-5" />
                    Tout copier ({currentResults.length})
                  </>
                )}
              </button>
            </div>

          </div>
        </div>

      </div>
      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar {
          height: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: #d1d5db;
          border-radius: 10px;
        }
      `}} />
    </div>
  );
}
