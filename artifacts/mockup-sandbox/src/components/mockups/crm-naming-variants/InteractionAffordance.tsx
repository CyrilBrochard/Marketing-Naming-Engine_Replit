import React, { useState, useMemo, useEffect, useRef } from "react";
import { Check, ChevronDown, Copy, Lock, RefreshCcw } from "lucide-react";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";

// --- DATA ---
const BRANDS = [
  { value: "VK", label: "VK – Vosker" },
  { value: "SP", label: "SP – Spypoint" },
];
const DELIVERY_TYPES_JOURNEY = [
  { value: "AUT", label: "AUT – Journey (automatisé)" },
  { value: "TRX", label: "TRX – Transactionnel" },
];
const DELIVERY_TYPES_OS = [
  { value: "OS", label: "OS – One Shot" },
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
const PLANS = [
  { value: "FY26", label: "FY26" },
  { value: "Q1", label: "Q1" },
  { value: "Q2", label: "Q2" },
];
const VERSIONS = [
  { value: "V1", label: "V1" },
  { value: "V2", label: "V2" },
];
const TESTS = [
  { value: "A", label: "A" },
  { value: "B", label: "B" },
];
const STEPS = [
  { value: "ST1", label: "ST1" },
  { value: "ST2", label: "ST2" },
];

// --- COMPONENTS ---

const TooltipProvider = TooltipPrimitive.Provider;
const Tooltip = TooltipPrimitive.Root;
const TooltipTrigger = TooltipPrimitive.Trigger;
const TooltipContent = React.forwardRef<
  React.ElementRef<typeof TooltipPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Content>
>(({ className, sideOffset = 4, ...props }, ref) => (
  <TooltipPrimitive.Content
    ref={ref}
    sideOffset={sideOffset}
    className="z-50 overflow-hidden rounded-md bg-slate-900 px-3 py-1.5 text-xs text-slate-50 animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2"
    {...props}
  />
));
TooltipContent.displayName = TooltipPrimitive.Content.displayName;

interface CustomSelectProps {
  label: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (val: string) => void;
  required?: boolean;
}

function CustomSelect({ label, options, value, onChange, required }: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const selectedOption = options.find((o) => o.value === value);

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center gap-2">
        <label className="text-sm font-semibold text-slate-700">{label}</label>
        {required && (
          <div
            className={`h-2 w-2 rounded-full ${
              value ? "bg-green-500" : "bg-slate-300"
            }`}
            title={value ? "Complété" : "Requis"}
          />
        )}
      </div>
      <PopoverPrimitive.Root open={open} onOpenChange={setOpen}>
        <PopoverPrimitive.Trigger asChild>
          <button
            className={`flex h-10 w-full items-center justify-between rounded-md border bg-white px-3 py-2 text-sm text-left shadow-sm ring-offset-white transition-colors hover:border-indigo-400 hover:bg-indigo-50 focus:outline-none focus:ring-3 focus:ring-indigo-500/30 ${
              !value ? "border-slate-300 text-slate-500" : "border-slate-300 text-slate-900"
            }`}
          >
            <span className="truncate">{selectedOption ? selectedOption.label : "▼ Choisir…"}</span>
            <ChevronDown
              className={`h-4 w-4 opacity-50 transition-transform duration-200 ${
                open ? "rotate-180" : ""
              }`}
            />
          </button>
        </PopoverPrimitive.Trigger>
        <PopoverPrimitive.Portal>
          <PopoverPrimitive.Content
            className="z-50 w-[var(--radix-popover-trigger-width)] rounded-md border bg-white p-1 text-slate-950 shadow-md outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2"
            align="start"
            sideOffset={4}
          >
            <div className="max-h-[300px] overflow-y-auto">
              {options.map((option) => (
                <div
                  key={option.value}
                  className="relative flex cursor-pointer select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none hover:bg-indigo-50 hover:text-indigo-900 focus:bg-indigo-50 focus:text-indigo-900 data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
                  onClick={() => {
                    onChange(option.value);
                    setOpen(false);
                  }}
                >
                  <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
                    {value === option.value ? (
                      <Check className="h-4 w-4 text-indigo-600" />
                    ) : (
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-300 opacity-0 transition-opacity hover:opacity-100" />
                    )}
                  </span>
                  {option.label}
                </div>
              ))}
            </div>
          </PopoverPrimitive.Content>
        </PopoverPrimitive.Portal>
      </PopoverPrimitive.Root>
    </div>
  );
}

interface CustomMultiSelectProps {
  label: string;
  options: { value: string; label: string }[];
  values: string[];
  onChange: (vals: string[]) => void;
  disabled?: boolean;
  disabledTooltip?: string;
}

function CustomMultiSelect({
  label,
  options,
  values,
  onChange,
  disabled,
  disabledTooltip,
}: CustomMultiSelectProps) {
  const [open, setOpen] = useState(false);

  const trigger = (
    <button
      disabled={disabled}
      className={`flex h-10 w-full items-center justify-between rounded-md border bg-white px-3 py-2 text-sm text-left shadow-sm ring-offset-white transition-colors focus:outline-none focus:ring-3 focus:ring-indigo-500/30 ${
        disabled
          ? "cursor-not-allowed border-slate-200 bg-slate-50 text-slate-400"
          : "border-slate-300 text-slate-900 hover:border-indigo-400 hover:bg-indigo-50"
      }`}
    >
      <div className="flex gap-2 truncate">
        {values.length > 0 ? (
          <span className="inline-flex items-center rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-semibold text-indigo-800">
            {values.length} sélectionné(s)
          </span>
        ) : disabled ? (
          <div className="flex items-center gap-2 text-slate-400">
            <Lock className="h-3 w-3" />
            <span>Verrouillé</span>
          </div>
        ) : (
          <span className="text-slate-500">+ Ajouter</span>
        )}
      </div>
      <ChevronDown
        className={`h-4 w-4 opacity-50 transition-transform duration-200 ${
          open ? "rotate-180" : ""
        }`}
      />
    </button>
  );

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center gap-2">
        <label className="text-sm font-semibold text-slate-700">{label}</label>
      </div>

      {disabled ? (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <div className="w-full">{trigger}</div>
            </TooltipTrigger>
            <TooltipContent>
              <p>{disabledTooltip}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      ) : (
        <PopoverPrimitive.Root open={open} onOpenChange={setOpen}>
          <PopoverPrimitive.Trigger asChild>{trigger}</PopoverPrimitive.Trigger>
          <PopoverPrimitive.Portal>
            <PopoverPrimitive.Content
              className="z-50 w-[var(--radix-popover-trigger-width)] rounded-md border bg-white p-1 text-slate-950 shadow-md outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2"
              align="start"
              sideOffset={4}
            >
              <div className="max-h-[300px] overflow-y-auto">
                {options.map((option) => {
                  const isSelected = values.includes(option.value);
                  return (
                    <div
                      key={option.value}
                      className="relative flex cursor-pointer select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none hover:bg-indigo-50 hover:text-indigo-900 focus:bg-indigo-50 focus:text-indigo-900"
                      onClick={() => {
                        onChange(
                          isSelected
                            ? values.filter((v) => v !== option.value)
                            : [...values, option.value]
                        );
                      }}
                    >
                      <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
                        {isSelected ? (
                          <Check className="h-4 w-4 text-indigo-600" />
                        ) : (
                          <span className="h-3 w-3 rounded-sm border border-slate-300" />
                        )}
                      </span>
                      {option.label}
                    </div>
                  );
                })}
              </div>
            </PopoverPrimitive.Content>
          </PopoverPrimitive.Portal>
        </PopoverPrimitive.Root>
      )}
    </div>
  );
}

function CopyButton({ text, label }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className={`flex items-center gap-1.5 rounded border px-2.5 py-1.5 text-xs font-medium transition-colors ${
        copied
          ? "border-green-200 bg-green-50 text-green-700"
          : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50"
      }`}
    >
      {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
      {label && <span>{copied ? "Copié !" : label}</span>}
    </button>
  );
}

// --- MAIN APP ---

export function InteractionAffordance() {
  const [mode, setMode] = useState<"journey" | "oneshot">("journey");

  const [brand, setBrand] = useState("");
  const [deliveryType, setDeliveryType] = useState("");
  const [initiative, setInitiative] = useState("");
  const [objective, setObjective] = useState("");
  const [channel, setChannel] = useState("");

  const [regions, setRegions] = useState<string[]>([]);
  const [countries, setCountries] = useState<string[]>([]);
  const [languages, setLanguages] = useState<string[]>([]);

  const [touchpoint, setTouchpoint] = useState("");
  const [segment, setSegment] = useState("");
  const [plan, setPlan] = useState("");
  const [version, setVersion] = useState("");
  const [test, setTest] = useState("");
  const [step, setStep] = useState("");

  const [activeTab, setActiveTab] = useState("campaign");

  const handleReset = () => {
    setBrand("");
    setDeliveryType("");
    setInitiative("");
    setObjective("");
    setChannel("");
    setRegions([]);
    setCountries([]);
    setLanguages([]);
    setTouchpoint("");
    setSegment("");
    setPlan("");
    setVersion("");
    setTest("");
    setStep("");
  };

  useEffect(() => {
    setDeliveryType("");
  }, [mode]);

  useEffect(() => {
    if (regions.length === 0) {
      setCountries([]);
      setLanguages([]);
    } else {
      setCountries(c => c.filter(val => {
        const ctry = COUNTRIES.find(x => x.value === val);
        return ctry && ctry.regions.some(r => regions.includes(r));
      }));
      setLanguages(l => l.filter(val => {
        const lang = LANGUAGES.find(x => x.value === val);
        return lang && lang.regions.some(r => regions.includes(r));
      }));
    }
  }, [regions]);

  const deliveryTypes = mode === "journey" ? DELIVERY_TYPES_JOURNEY : DELIVERY_TYPES_OS;

  const requiredFieldsCount = mode === "journey" ? 5 : 4;
  const filledRequiredFields = [
    brand,
    deliveryType,
    initiative,
    objective,
    mode === "journey" ? channel : "always_filled",
  ].filter(Boolean).length;
  const progressPercent = (filledRequiredFields / requiredFieldsCount) * 100;

  const availableCountries = useMemo(() => {
    if (regions.length === 0) return COUNTRIES;
    return COUNTRIES.filter(c => c.regions.some(r => regions.includes(r)));
  }, [regions]);

  const availableLanguages = useMemo(() => {
    if (regions.length === 0) return LANGUAGES;
    return LANGUAGES.filter(l => l.regions.some(r => regions.includes(r)));
  }, [regions]);

  const campaignNameParts = [brand, deliveryType, initiative, objective].filter(Boolean);
  const campaignName = campaignNameParts.length > 0 ? campaignNameParts.join("_") : "";
  const campaignCode = campaignName;

  const generateAssets = (useFullText: boolean = false) => {
    const assets: string[] = [];
    if (!campaignName) return assets;

    const baseParts = [
      brand,
      deliveryType,
      initiative,
      touchpoint,
      objective,
      channel,
      regions.length > 0 ? regions[0] : "",
    ];

    const cList = countries.length > 0 ? countries : [""];
    const lList = languages.length > 0 ? languages : [""];

    const suffixParts = [segment, plan, version, test, step];

    cList.forEach((c) => {
      lList.forEach((l) => {
        const allParts = [...baseParts, c, l, ...suffixParts].filter(Boolean);

        if (useFullText) {
          const resolveLabel = (val: string, source: any[]) => {
            const found = source.find((item) => item.value === val);
            if (!found) return val;
            const parts = found.label.split(" – ");
            return parts.length > 1 ? parts[1] : found.label;
          };

          const fullParts = allParts.map((p) => {
            if (p === brand) return resolveLabel(p, BRANDS);
            if (p === deliveryType) return resolveLabel(p, [...DELIVERY_TYPES_JOURNEY, ...DELIVERY_TYPES_OS]);
            if (p === initiative) return resolveLabel(p, INITIATIVES);
            if (p === touchpoint) return resolveLabel(p, TOUCHPOINTS);
            if (p === objective) return resolveLabel(p, OBJECTIVES);
            if (p === channel) return resolveLabel(p, CHANNELS);
            if (regions.includes(p)) return resolveLabel(p, REGIONS);
            if (countries.includes(p)) return resolveLabel(p, COUNTRIES);
            if (languages.includes(p)) return resolveLabel(p, LANGUAGES);
            if (p === segment) return resolveLabel(p, SEGMENTS);
            if (p === plan) return resolveLabel(p, PLANS);
            if (p === version) return resolveLabel(p, VERSIONS);
            if (p === test) return resolveLabel(p, TESTS);
            if (p === step) return resolveLabel(p, STEPS);
            return p;
          });
          assets.push(fullParts.join("_"));
        } else {
          assets.push(allParts.join("_"));
        }
      });
    });

    return assets;
  };

  const assetAcronyms = generateAssets(false);
  const assetFull = generateAssets(true);

  const getLimitColor = (length: number, limit: number) => {
    if (length === 0) return "bg-slate-100 text-slate-500 border-slate-200";
    if (length > limit) return "bg-amber-100 text-amber-800 border-amber-200";
    return "bg-green-100 text-green-800 border-green-200";
  };

  const copyAllAssets = () => {
    const list = activeTab === "assetAcro" ? assetAcronyms : assetFull;
    if (list.length > 0) {
      navigator.clipboard.writeText(list.join("\n"));
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-20">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-6 py-4 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <h1 className="text-xl font-bold tracking-tight">Générateur de Noms</h1>
            
            <div className="flex bg-slate-100 p-1 rounded-lg">
              <button
                className={`relative px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${
                  mode === "journey" ? "bg-white text-indigo-700 shadow-sm" : "text-slate-600 hover:text-slate-900"
                }`}
                onClick={() => setMode("journey")}
              >
                Journey / Automatisé
                {mode === "journey" && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 rounded-b-md" />
                )}
              </button>
              <button
                className={`relative px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${
                  mode === "oneshot" ? "bg-white text-indigo-700 shadow-sm" : "text-slate-600 hover:text-slate-900"
                }`}
                onClick={() => setMode("oneshot")}
              >
                One Shot / Campagne
                {mode === "oneshot" && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 rounded-b-md" />
                )}
              </button>
            </div>
          </div>

          <button
            onClick={handleReset}
            className="text-sm font-medium text-slate-500 hover:text-red-600 flex items-center gap-1.5 transition-colors"
          >
            <RefreshCcw className="h-4 w-4" />
            Réinitialiser
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-6 px-6 flex flex-col lg:flex-row gap-8 items-start">
        {/* FORM (Left Column) */}
        <div className="flex-1 w-full space-y-8">
          
          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-4 border-b border-slate-200 pb-2">Informations requises</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
              <CustomSelect label="Marque" options={BRANDS} value={brand} onChange={setBrand} required />
              <CustomSelect label="Type de livraison" options={deliveryTypes} value={deliveryType} onChange={setDeliveryType} required />
              <CustomSelect label="Initiative" options={INITIATIVES} value={initiative} onChange={setInitiative} required />
              <CustomSelect label="Objectif" options={OBJECTIVES} value={objective} onChange={setObjective} required />
              {mode === "journey" && (
                <CustomSelect label="Canal" options={CHANNELS} value={channel} onChange={setChannel} required />
              )}
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-4 border-b border-slate-200 pb-2">Géographie (Optionnel)</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <CustomMultiSelect 
                label="Région(s)" 
                options={REGIONS} 
                values={regions} 
                onChange={setRegions} 
              />
              <CustomMultiSelect 
                label="Pays" 
                options={availableCountries} 
                values={countries} 
                onChange={setCountries}
                disabled={regions.length === 0}
                disabledTooltip="Sélectionnez une région d'abord"
              />
              <CustomMultiSelect 
                label="Langue(s)" 
                options={availableLanguages} 
                values={languages} 
                onChange={setLanguages}
                disabled={regions.length === 0}
                disabledTooltip="Sélectionnez une région d'abord"
              />
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-4 border-b border-slate-200 pb-2">Attributs additionnels (Optionnel)</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-5">
              <CustomSelect label="Touchpoint" options={TOUCHPOINTS} value={touchpoint} onChange={setTouchpoint} />
              <CustomSelect label="Segment" options={SEGMENTS} value={segment} onChange={setSegment} />
              <CustomSelect label="Plan" options={PLANS} value={plan} onChange={setPlan} />
              <CustomSelect label="Version" options={VERSIONS} value={version} onChange={setVersion} />
              <CustomSelect label="Test" options={TESTS} value={test} onChange={setTest} />
              <CustomSelect label="Étape" options={STEPS} value={step} onChange={setStep} />
            </div>
          </section>
        </div>

        {/* RESULTS (Right Column) */}
        <div className="w-full lg:w-[450px] shrink-0 sticky top-24">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
            
            {/* Status Bar */}
            <div className="h-1.5 w-full bg-slate-100">
              <div 
                className="h-full bg-indigo-500 transition-all duration-500 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div className="p-5">
              <h3 className="font-bold text-lg mb-4">Résultats</h3>
              
              <div className="flex border-b border-slate-200 mb-4">
                <button
                  className={`px-3 py-2 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === "campaign" ? "border-indigo-600 text-indigo-700" : "border-transparent text-slate-500 hover:text-slate-800"
                  }`}
                  onClick={() => setActiveTab("campaign")}
                >
                  Campaign Name
                </button>
                <button
                  className={`px-3 py-2 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === "code" ? "border-indigo-600 text-indigo-700" : "border-transparent text-slate-500 hover:text-slate-800"
                  }`}
                  onClick={() => setActiveTab("code")}
                >
                  Code
                </button>
                <button
                  className={`px-3 py-2 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === "assetAcro" ? "border-indigo-600 text-indigo-700" : "border-transparent text-slate-500 hover:text-slate-800"
                  }`}
                  onClick={() => setActiveTab("assetAcro")}
                >
                  Asset (Acro)
                </button>
                <button
                  className={`px-3 py-2 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === "assetFull" ? "border-indigo-600 text-indigo-700" : "border-transparent text-slate-500 hover:text-slate-800"
                  }`}
                  onClick={() => setActiveTab("assetFull")}
                >
                  Asset (Complet)
                </button>
              </div>

              <div className="min-h-[200px] max-h-[500px] overflow-y-auto">
                {progressPercent < 100 ? (
                  <div className="flex flex-col items-center justify-center h-[200px] text-slate-400 text-sm text-center px-4">
                    <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center mb-3 border border-slate-100">
                      <Lock className="h-5 w-5 text-slate-300" />
                    </div>
                    Complétez les champs requis pour générer les noms. ({filledRequiredFields}/{requiredFieldsCount})
                  </div>
                ) : (
                  <div className="space-y-3">
                    {activeTab === "campaign" && (
                      <div className="group relative bg-slate-50 rounded-lg p-3 border border-slate-200 flex flex-col gap-2">
                        <div className="flex items-center justify-between gap-4">
                          <code className="text-sm font-mono break-all">{campaignName}</code>
                          <CopyButton text={campaignName} label="Copier" />
                        </div>
                        <div className="flex justify-end">
                           <span className={`text-xs px-2 py-0.5 rounded-full border ${getLimitColor(campaignName.length, 50)}`}>
                             {campaignName.length}/50
                           </span>
                        </div>
                      </div>
                    )}

                    {activeTab === "code" && (
                      <div className="group relative bg-slate-50 rounded-lg p-3 border border-slate-200 flex flex-col gap-2">
                        <div className="flex items-center justify-between gap-4">
                          <code className="text-sm font-mono break-all">{campaignCode}</code>
                          <CopyButton text={campaignCode} label="Copier" />
                        </div>
                        <div className="flex justify-end">
                           <span className={`text-xs px-2 py-0.5 rounded-full border ${getLimitColor(campaignCode.length, 128)}`}>
                             {campaignCode.length}/128
                           </span>
                        </div>
                      </div>
                    )}

                    {activeTab === "assetAcro" && (
                      <>
                        {assetAcronyms.map((asset, i) => (
                          <div key={i} className="group relative bg-slate-50 rounded-lg p-3 border border-slate-200 flex flex-col gap-2">
                             <div className="flex items-center justify-between gap-4">
                              <code className="text-sm font-mono break-all">{asset}</code>
                              <CopyButton text={asset} label="Copier" />
                            </div>
                            <div className="flex justify-end">
                              <span className={`text-xs px-2 py-0.5 rounded-full border ${getLimitColor(asset.length, 100)}`}>
                                {asset.length}/100
                              </span>
                            </div>
                          </div>
                        ))}
                      </>
                    )}

                    {activeTab === "assetFull" && (
                      <>
                        {assetFull.map((asset, i) => (
                          <div key={i} className="group relative bg-slate-50 rounded-lg p-3 border border-slate-200 flex flex-col gap-2">
                             <div className="flex items-center justify-between gap-4">
                              <code className="text-sm font-mono break-all">{asset}</code>
                              <CopyButton text={asset} label="Copier" />
                            </div>
                          </div>
                        ))}
                      </>
                    )}
                  </div>
                )}
              </div>

              {progressPercent === 100 && (activeTab === "assetAcro" || activeTab === "assetFull") && (
                <div className="mt-4 pt-4 border-t border-slate-100">
                  <button
                    onClick={copyAllAssets}
                    className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 px-4 rounded-md transition-colors shadow-sm"
                  >
                    <Copy className="h-4 w-4" />
                    Tout copier ({activeTab === "assetAcro" ? assetAcronyms.length : assetFull.length})
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
