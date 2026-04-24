import React, { useState } from "react";
import { Check, Copy, Lock, Info } from "lucide-react";

const BRANDS = [
  { value: "VK", label: "VK – Vosker" },
  { value: "SP", label: "SP – Spypoint" },
];
const DELIVERY_TYPES = [
  { value: "AUT", label: "AUT – Journey (automatisé)" },
  { value: "TRX", label: "TRX – Transactionnel" },
];
const DELIVERY_TYPES_OS = [
  { value: "OS", label: "OS – One Shot" },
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

export function InfoHierarchy() {
  const [mode, setMode] = useState<"journey" | "oneshot">("journey");
  
  const [formData, setFormData] = useState({
    brand: "",
    deliveryType: "",
    initiative: "",
    objective: "",
    channel: "",
    regions: [] as string[],
    countries: [] as string[],
    languages: [] as string[],
    touchpoint: "",
    segment: "",
    plan: "",
    version: "",
    test: "",
    step: ""
  });

  const handleSelect = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleMultiSelect = (field: "regions" | "countries" | "languages", value: string) => {
    setFormData(prev => {
      const current = prev[field];
      const updated = current.includes(value) 
        ? current.filter(v => v !== value)
        : [...current, value];
      
      if (field === "regions") {
        return {
          ...prev,
          regions: updated,
          countries: prev.countries.filter(c => COUNTRIES.find(cnt => cnt.value === c)?.regions.some(r => updated.includes(r))),
          languages: prev.languages.filter(l => LANGUAGES.find(lng => lng.value === l)?.regions.some(r => updated.includes(r)))
        };
      }
      return { ...prev, [field]: updated };
    });
  };

  const reqFieldsFilled = {
    brand: !!formData.brand,
    deliveryType: !!formData.deliveryType,
    initiative: !!formData.initiative,
    objective: !!formData.objective,
    channel: !!formData.channel,
  };

  const isCampaignNameReady = reqFieldsFilled.brand && reqFieldsFilled.deliveryType && reqFieldsFilled.initiative && reqFieldsFilled.objective;
  const isCampaignCodeReady = isCampaignNameReady && reqFieldsFilled.channel;
  
  const isGeographyReady = formData.regions.length > 0 && formData.countries.length > 0 && formData.languages.length > 0;
  const isAssetsReady = isCampaignCodeReady && isGeographyReady;

  const campaignName = isCampaignNameReady 
    ? [formData.brand, formData.deliveryType, formData.initiative, formData.objective].join("_")
    : "";
    
  const campaignCode = isCampaignCodeReady
    ? [formData.brand, formData.deliveryType, formData.initiative, formData.objective, formData.channel].join("_")
    : "";

  const generateAssets = (useFullLabel = false) => {
    if (!isAssetsReady) return [];
    
    const assets: string[] = [];
    
    const getVal = (val: string, options: any[]) => {
      if (!val) return "";
      if (!useFullLabel) return val;
      const opt = options.find(o => o.value === val);
      return opt ? opt.label.split(" – ")[1] || opt.label : val;
    };

    const baseValues = [
      getVal(formData.brand, BRANDS),
      getVal(formData.deliveryType, mode === "journey" ? DELIVERY_TYPES : DELIVERY_TYPES_OS),
      getVal(formData.initiative, INITIATIVES),
      getVal(formData.touchpoint, TOUCHPOINTS),
      getVal(formData.objective, OBJECTIVES),
      getVal(formData.channel, CHANNELS),
      getVal(formData.regions[0], REGIONS)
    ];

    formData.countries.forEach(country => {
      formData.languages.forEach(lang => {
        const parts = [
          ...baseValues,
          getVal(country, COUNTRIES),
          getVal(lang, LANGUAGES),
          getVal(formData.segment, SEGMENTS),
          getVal(formData.plan, PLANS),
          getVal(formData.version, VERSIONS),
          getVal(formData.test, TESTS),
          getVal(formData.step, STEPS)
        ].filter(Boolean);
        assets.push(parts.join("_"));
      });
    });
    
    return assets;
  };

  const assetsAcronyms = generateAssets(false);
  const assetsFull = generateAssets(true);

  const availableTabs = [
    { id: "name", label: "Campaign Name", ready: isCampaignNameReady },
    { id: "code", label: "Campaign Code", ready: isCampaignCodeReady },
    { id: "acronyms", label: "Assets (Acr)", ready: isAssetsReady },
    { id: "full", label: "Assets (Full)", ready: isAssetsReady }
  ];

  const firstReadyTab = availableTabs.find(t => t.ready)?.id || "name";
  const [activeTab, setActiveTab] = useState(firstReadyTab);

  React.useEffect(() => {
    if (isCampaignNameReady && activeTab === "name" && !availableTabs.find(t => t.id === activeTab)?.ready) {
      setActiveTab("name");
    }
  }, [isCampaignNameReady]);

  const availableCountries = COUNTRIES.filter(c => formData.regions.length === 0 || c.regions.some(r => formData.regions.includes(r)));
  const availableLanguages = LANGUAGES.filter(l => formData.regions.length === 0 || l.regions.some(r => formData.regions.includes(r)));

  const FieldSelect = ({ label, required = false, value, onChange, options, bold = false }: any) => (
    <div className="flex flex-col gap-1.5">
      <label className={`text-sm ${bold ? 'font-semibold text-gray-700' : 'text-sm text-gray-400'}`}>
        {label} {required && <span className="text-indigo-600">*</span>}
      </label>
      <select 
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full rounded-md border bg-white px-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${bold ? 'py-3 border-gray-300 shadow-sm' : 'py-2 border-gray-200 text-gray-600'}`}
      >
        <option value="">Sélectionner...</option>
        {options.map((o: any) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </div>
  );

  const MultiSelectBtn = ({ label, selected, onClick }: any) => (
    <button
      onClick={onClick}
      className={`px-3 py-1.5 text-sm rounded-md border transition-colors ${selected ? 'bg-indigo-50 border-indigo-200 text-indigo-700 font-medium' : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'}`}
    >
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-100 flex p-4 md:p-8 font-sans">
      <div className="mx-auto w-full max-w-7xl flex flex-col md:flex-row gap-8">
        
        {/* LEFT COLUMN: FORM */}
        <div className="w-full md:w-[60%] flex flex-col gap-6">
          
          {/* Format Banner */}
          <div className="bg-gray-900 text-white rounded-xl p-6 shadow-lg">
            <h2 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-2">Format cible</h2>
            <div className="font-mono text-sm sm:text-base break-all text-indigo-200">
              [Brand]_[Delivery]_[Initiative]_[Touchpoint]_[Objective]_[Channel]_[Region]_[Country]_[Language]_[Segment]_[Plan]_[Version]_[Test]_[Step]
            </div>
          </div>

          {/* Mode Tabs */}
          <div className="flex p-1 bg-white rounded-lg shadow-sm border border-gray-200 self-start">
            <button 
              className={`px-6 py-2.5 text-sm font-medium rounded-md transition-colors ${mode === "journey" ? "bg-indigo-600 text-white shadow" : "text-gray-600 hover:bg-gray-50"}`}
              onClick={() => { setMode("journey"); setFormData(p => ({...p, deliveryType: ""})) }}
            >
              Journey / CRM Automatisé
            </button>
            <button 
              className={`px-6 py-2.5 text-sm font-medium rounded-md transition-colors ${mode === "oneshot" ? "bg-indigo-600 text-white shadow" : "text-gray-600 hover:bg-gray-50"}`}
              onClick={() => { setMode("oneshot"); setFormData(p => ({...p, deliveryType: ""})) }}
            >
              One Shot / Campagne
            </button>
          </div>

          {/* Form Sections Container with Line */}
          <div className="relative flex flex-col gap-10 bg-white p-8 rounded-xl shadow-sm border border-gray-200">
            {/* Vertical connecting line */}
            <div className="absolute left-[3.25rem] top-12 bottom-12 w-0.5 bg-indigo-100"></div>

            {/* STEP 1: Required Dimensions */}
            <div className="relative flex gap-6">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-white border-2 border-indigo-600 text-indigo-600 flex items-center justify-center font-bold text-lg z-10 shadow-sm">
                1
              </div>
              <div className="flex-1 bg-gray-50 p-6 rounded-xl border border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 mb-6">Dimensions requises</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <FieldSelect label="Brand" required value={formData.brand} onChange={(v: string) => handleSelect("brand", v)} options={BRANDS} bold />
                  <FieldSelect label="Delivery Type" required value={formData.deliveryType} onChange={(v: string) => handleSelect("deliveryType", v)} options={mode === "journey" ? DELIVERY_TYPES : DELIVERY_TYPES_OS} bold />
                  <FieldSelect label="Initiative" required value={formData.initiative} onChange={(v: string) => handleSelect("initiative", v)} options={INITIATIVES} bold />
                  <FieldSelect label="Objective" required value={formData.objective} onChange={(v: string) => handleSelect("objective", v)} options={OBJECTIVES} bold />
                  <FieldSelect label="Channel" required value={formData.channel} onChange={(v: string) => handleSelect("channel", v)} options={CHANNELS} bold />
                </div>
              </div>
            </div>

            {/* STEP 2: Geography */}
            <div className="relative flex gap-6">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-white border-2 border-indigo-600 text-indigo-600 flex items-center justify-center font-bold text-lg z-10 shadow-sm">
                2
              </div>
              <div className="flex-1 bg-gray-50 p-6 rounded-xl border border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 mb-6">Géographie</h3>
                <div className="flex flex-col gap-6">
                  <div>
                    <label className="text-sm font-semibold text-gray-700 mb-2 block">Région <span className="text-indigo-600">*</span></label>
                    <div className="flex flex-wrap gap-2">
                      {REGIONS.map(r => (
                        <MultiSelectBtn key={r.value} label={r.label} selected={formData.regions.includes(r.value)} onClick={() => handleMultiSelect("regions", r.value)} />
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-gray-700 mb-2 block">Pays <span className="text-indigo-600">*</span></label>
                    <div className="flex flex-wrap gap-2">
                      {availableCountries.map(c => (
                        <MultiSelectBtn key={c.value} label={c.label} selected={formData.countries.includes(c.value)} onClick={() => handleMultiSelect("countries", c.value)} />
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-gray-700 mb-2 block">Langue <span className="text-indigo-600">*</span></label>
                    <div className="flex flex-wrap gap-2">
                      {availableLanguages.map(l => (
                        <MultiSelectBtn key={l.value} label={l.label} selected={formData.languages.includes(l.value)} onClick={() => handleMultiSelect("languages", l.value)} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* STEP 3: Optional Dimensions */}
            <div className="relative flex gap-6">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-white border-2 border-indigo-600 text-indigo-600 flex items-center justify-center font-bold text-lg z-10 shadow-sm">
                3
              </div>
              <div className="flex-1 bg-white p-6 rounded-xl border border-gray-200 border-dashed">
                <h3 className="text-lg font-bold text-gray-900 mb-6">Dimensions optionnelles</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <FieldSelect label="Touchpoint" value={formData.touchpoint} onChange={(v: string) => handleSelect("touchpoint", v)} options={TOUCHPOINTS} />
                  <FieldSelect label="Segment" value={formData.segment} onChange={(v: string) => handleSelect("segment", v)} options={SEGMENTS} />
                  <FieldSelect label="Plan" value={formData.plan} onChange={(v: string) => handleSelect("plan", v)} options={PLANS} />
                  <FieldSelect label="Version" value={formData.version} onChange={(v: string) => handleSelect("version", v)} options={VERSIONS} />
                  <FieldSelect label="Test" value={formData.test} onChange={(v: string) => handleSelect("test", v)} options={TESTS} />
                  <FieldSelect label="Step" value={formData.step} onChange={(v: string) => handleSelect("step", v)} options={STEPS} />
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* RIGHT COLUMN: RESULTS PANEL */}
        <div className="w-full md:w-[40%]">
          <div className="sticky top-8 flex flex-col gap-6">
            
            {/* Completion Guide */}
            <div className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
              <div className="bg-gray-50 border-b border-gray-200 p-4">
                <h3 className="font-bold text-gray-900">Progression</h3>
              </div>
              <div className="p-5 flex flex-col gap-6">
                
                <div className="flex flex-col gap-3">
                  <div className="text-sm font-semibold text-gray-800 flex justify-between items-center">
                    Campaign Name
                    {isCampaignNameReady ? <Badge text="Prêt" color="green" /> : <Badge text="En attente" color="gray" />}
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <CheckItem label="Brand" active={reqFieldsFilled.brand} />
                    <CheckItem label="Delivery" active={reqFieldsFilled.deliveryType} />
                    <CheckItem label="Initiative" active={reqFieldsFilled.initiative} />
                    <CheckItem label="Objective" active={reqFieldsFilled.objective} />
                  </div>
                </div>

                <div className="flex flex-col gap-3 pt-4 border-t border-gray-100">
                  <div className="text-sm font-semibold text-gray-800 flex justify-between items-center">
                    Campaign Code
                    {isCampaignCodeReady ? <Badge text="Prêt" color="green" /> : <Badge text="En attente" color="gray" />}
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <CheckItem label="Campaign Name" active={isCampaignNameReady} />
                    <CheckItem label="Channel" active={reqFieldsFilled.channel} />
                  </div>
                </div>

                <div className="flex flex-col gap-3 pt-4 border-t border-gray-100">
                  <div className="text-sm font-semibold text-gray-800 flex justify-between items-center">
                    Assets
                    {isAssetsReady ? <Badge text="Prêt" color="green" /> : <Badge text="En attente" color="gray" />}
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <CheckItem label="Campaign Code" active={isCampaignCodeReady} />
                    <CheckItem label="Region" active={formData.regions.length > 0} />
                    <CheckItem label="Country" active={formData.countries.length > 0} />
                    <CheckItem label="Language" active={formData.languages.length > 0} />
                  </div>
                </div>

              </div>
            </div>

            {/* Results output */}
            <div className="bg-white rounded-xl shadow-lg border border-indigo-100 overflow-hidden">
              <div className="flex border-b border-gray-100 bg-gray-50">
                {availableTabs.map(tab => (
                  <TabBtn 
                    key={tab.id}
                    label={tab.label} 
                    active={activeTab === tab.id} 
                    onClick={() => setActiveTab(tab.id)} 
                    disabled={!tab.ready} 
                  />
                ))}
              </div>

              <div className="p-4 bg-white min-h-[300px]">
                {activeTab === "name" && (
                  <ResultContent 
                    ready={isCampaignNameReady} 
                    title="Campaign Name" 
                    value={campaignName} 
                    limit={50} 
                  />
                )}
                {activeTab === "code" && (
                  <ResultContent 
                    ready={isCampaignCodeReady} 
                    title="Campaign Code" 
                    value={campaignCode} 
                    limit={128} 
                  />
                )}
                {activeTab === "acronyms" && (
                  <ResultContentList 
                    ready={isAssetsReady} 
                    title="Asset Acronyms" 
                    values={assetsAcronyms} 
                    limit={100} 
                  />
                )}
                {activeTab === "full" && (
                  <ResultContentList 
                    ready={isAssetsReady} 
                    title="Asset Full" 
                    values={assetsFull} 
                  />
                )}
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

function CheckItem({ label, active }: { label: string, active: boolean }) {
  return (
    <div className={`flex items-center gap-2 px-2.5 py-1.5 rounded-md border ${active ? 'bg-green-50 border-green-200 text-green-700' : 'bg-gray-50 border-gray-200 text-gray-400'}`}>
      {active ? <Check className="w-3.5 h-3.5" /> : <div className="w-3.5 h-3.5 rounded-full border border-gray-300 bg-white" />}
      {label}
    </div>
  );
}

function Badge({ text, color }: { text: string, color: 'green' | 'indigo' | 'gray' }) {
  const colors = {
    green: "bg-green-100 text-green-700 border-green-200",
    indigo: "bg-indigo-100 text-indigo-700 border-indigo-200",
    gray: "bg-gray-100 text-gray-500 border-gray-200"
  };
  return <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${colors[color]}`}>{text}</span>;
}

function TabBtn({ label, active, onClick, disabled }: { label: string, active: boolean, onClick: () => void, disabled: boolean }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`flex-1 py-3 text-xs sm:text-sm font-medium border-b-2 transition-colors flex flex-col items-center justify-center gap-1
        ${disabled ? 'text-gray-300 border-transparent cursor-not-allowed' : 
          active ? 'text-indigo-600 border-indigo-600 bg-white' : 'text-gray-500 border-transparent hover:text-gray-700 hover:bg-gray-100'
        }`}
    >
      {disabled && <Lock className="w-3 h-3 mb-0.5 opacity-50" />}
      {label}
    </button>
  );
}

function ResultContent({ ready, title, value, limit }: { ready: boolean, title: string, value: string, limit?: number }) {
  if (!ready) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-gray-400 gap-3 py-20">
        <Lock className="w-10 h-10 opacity-20" />
        <p className="text-sm font-medium">Complétez les champs requis</p>
      </div>
    );
  }

  const length = value.length;
  const isOverLimit = limit ? length > limit : false;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex justify-between items-center">
        <span className="text-sm font-bold text-gray-900">{title}</span>
        {limit && (
          <span className={`text-xs ${isOverLimit ? 'text-red-500 font-bold' : 'text-gray-500'}`}>
            {length} / {limit} caractères
          </span>
        )}
      </div>
      <div className="relative group">
        <div className={`p-4 rounded-lg border font-mono text-sm break-all ${isOverLimit ? 'bg-red-50 border-red-200 text-red-900' : 'bg-gray-50 border-gray-200 text-gray-900'}`}>
          {value}
        </div>
        <button 
          onClick={() => navigator.clipboard.writeText(value)}
          className="absolute top-2 right-2 p-2 bg-white border border-gray-200 rounded-md shadow-sm opacity-0 group-hover:opacity-100 transition-opacity hover:bg-gray-50 hover:text-indigo-600 text-gray-500"
          title="Copier"
        >
          <Copy className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

function ResultContentList({ ready, title, values, limit }: { ready: boolean, title: string, values: string[], limit?: number }) {
  if (!ready) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-gray-400 gap-3 py-20">
        <Lock className="w-10 h-10 opacity-20" />
        <p className="text-sm font-medium">Complétez les champs requis</p>
      </div>
    );
  }

  if (values.length === 0) {
    return (
      <div className="p-4 text-sm text-gray-500 italic text-center py-10">
        Aucun asset généré. Vérifiez vos sélections géographiques.
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex justify-between items-center">
        <span className="text-sm font-bold text-gray-900">{title} ({values.length})</span>
        <button 
          onClick={() => navigator.clipboard.writeText(values.join("\n"))}
          className="text-xs flex items-center gap-1.5 px-2 py-1 rounded border border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 font-medium transition-colors"
        >
          <Copy className="w-3.5 h-3.5" /> Tout copier
        </button>
      </div>
      <div className="flex flex-col gap-2 max-h-[500px] overflow-y-auto pr-2">
        {values.map((val, i) => {
          const length = val.length;
          const isOverLimit = limit ? length > limit : false;
          return (
            <div key={i} className="relative group flex flex-col gap-1">
              <div className={`p-3 rounded-lg border font-mono text-xs break-all pr-10 ${isOverLimit ? 'bg-red-50 border-red-200 text-red-900' : 'bg-gray-50 border-gray-200 text-gray-900'}`}>
                {val}
              </div>
              <button 
                onClick={() => navigator.clipboard.writeText(val)}
                className="absolute top-2.5 right-2 p-1.5 bg-white border border-gray-200 rounded shadow-sm opacity-0 group-hover:opacity-100 transition-opacity hover:bg-gray-50 hover:text-indigo-600 text-gray-400"
                title="Copier"
              >
                <Copy className="w-3.5 h-3.5" />
              </button>
              {limit && (
                <span className={`text-[10px] absolute bottom-1 right-12 ${isOverLimit ? 'text-red-500 font-bold' : 'text-gray-400'}`}>
                  {length}/{limit}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
