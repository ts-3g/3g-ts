// Document templates for CWA 18150:2024 compliance
import { z } from "zod";

export type DocumentTemplateType = 
  | "dti_policy"
  | "test_protocol"
  | "test_report"
  | "operator_training_plan"
  | "compliance_documentation"
  | "operational_scenario"
  | "performance_requirements"
  | "system_integration"
  | "risk_assessment_report"
  | "incident_analysis";

export interface DocumentTemplate {
  id: DocumentTemplateType;
  name: string;
  description: string;
  category: string;
  supportedStandards: string[];
  requiredFields: TemplateField[];
  optionalFields?: TemplateField[];
}

export interface TemplateField {
  id: string;
  label: string;
  type: "text" | "textarea" | "number" | "date" | "select" | "multiselect" | "checkbox" | "file";
  placeholder?: string;
  options?: { value: string; label: string }[];
  validation?: z.ZodType<any>;
  helpText?: string;
}

// DTI (Detection, Tracking, Identification) Policy Template
export const dtiPolicyTemplate: DocumentTemplate = {
  id: "dti_policy",
  name: "Polityka DTI (Detekcja, Śledzenie, Identyfikacja)",
  description: "Dokument definiujący politykę organizacji w zakresie systemów detekcji, śledzenia i identyfikacji dronów zgodnie z CWA 18150:2024",
  category: "policy",
  supportedStandards: ["CWA 18150:2024", "ASTM F3482"],
  requiredFields: [
    {
      id: "organizationName",
      label: "Nazwa organizacji",
      type: "text",
      placeholder: "np. Secure2Me Sp. z o.o.",
      validation: z.string().min(1, "Nazwa organizacji jest wymagana")
    },
    {
      id: "facilityType",
      label: "Typ obiektu chronionego",
      type: "select",
      options: [
        { value: "prison", label: "Więzienie" },
        { value: "airport", label: "Lotnisko" },
        { value: "nuclear", label: "Elektrownia nuklearna" },
        { value: "government", label: "Obiekt rządowy" },
        { value: "stadium", label: "Stadion" },
        { value: "concert", label: "Arena koncertowa" },
        { value: "rally", label: "Wiec/Zgromadzenie" },
        { value: "summit", label: "Szczyt dyplomatyczny" },
        { value: "land_border", label: "Granica lądowa" },
        { value: "maritime_border", label: "Granica morska" }
      ],
      validation: z.string().min(1, "Typ obiektu jest wymagany")
    },
    {
      id: "threatLevel",
      label: "Poziom zagrożenia",
      type: "select",
      options: [
        { value: "low", label: "Niski" },
        { value: "medium", label: "Średni" },
        { value: "high", label: "Wysoki" },
        { value: "critical", label: "Krytyczny" }
      ],
      validation: z.string().min(1, "Poziom zagrożenia jest wymagany")
    },
    {
      id: "detectionRequirements",
      label: "Wymagania detekcji",
      type: "textarea",
      placeholder: "Opis wymagań dotyczących zasięgu detekcji, czułości, wskaźnika fałszywych alarmów...",
      helpText: "Zgodnie z CWA 18150 - określ minimalne parametry detekcji dronów"
    },
    {
      id: "trackingRequirements",
      label: "Wymagania śledzenia",
      type: "textarea",
      placeholder: "Dokładność śledzenia pozycji, częstotliwość aktualizacji, ciągłość śledzenia...",
      helpText: "Parametry dokładności śledzenia ciągłego ruchu drona"
    },
    {
      id: "identificationRequirements",
      label: "Wymagania identyfikacji",
      type: "textarea",
      placeholder: "Zdolność identyfikacji modelu, producenta, ładunku...",
      helpText: "Określenie możliwości identyfikacji typu, modelu i potencjalnego ładunku drona"
    }
  ],
  optionalFields: [
    {
      id: "responseProcedure",
      label: "Procedura reakcji na zagrożenie",
      type: "textarea",
      placeholder: "Kroki podejmowane po wykryciu zagrożenia..."
    },
    {
      id: "legalFramework",
      label: "Ramy prawne",
      type: "textarea",
      placeholder: "Podstawy prawne wdrożenia systemów C-UAS..."
    }
  ]
};

// Test Protocol Template
export const testProtocolTemplate: DocumentTemplate = {
  id: "test_protocol",
  name: "Protokół Testowy C-UAS",
  description: "Standardowy protokół testowania systemów DTI zgodnie z metodologią CWA 18150:2024",
  category: "testing",
  supportedStandards: ["CWA 18150:2024", "ED-286", "ED-322"],
  requiredFields: [
    {
      id: "testName",
      label: "Nazwa testu",
      type: "text",
      validation: z.string().min(1, "Nazwa testu jest wymagana")
    },
    {
      id: "testDate",
      label: "Data przeprowadzenia testu",
      type: "date",
      validation: z.string().min(1, "Data testu jest wymagana")
    },
    {
      id: "testScenario",
      label: "Scenariusz testowy",
      type: "select",
      options: [
        { value: "prison", label: "Więzienie" },
        { value: "airport", label: "Lotnisko" },
        { value: "nuclear", label: "Elektrownia nuklearna" },
        { value: "government", label: "Obiekt rządowy" },
        { value: "stadium", label: "Stadion" },
        { value: "concert", label: "Arena koncertowa" },
        { value: "rally", label: "Wiec" },
        { value: "summit", label: "Szczyt" },
        { value: "land_border", label: "Granica lądowa" },
        { value: "maritime_border", label: "Granica morska" }
      ],
      validation: z.string().min(1, "Scenariusz testowy jest wymagany")
    },
    {
      id: "droneTypes",
      label: "Typy dronów użytych w teście",
      type: "multiselect",
      options: [
        { value: "mini", label: "Mini (< 2 kg)" },
        { value: "small", label: "Małe (2-25 kg)" },
        { value: "medium", label: "Średnie (25-150 kg)" },
        { value: "large", label: "Duże (> 150 kg)" },
        { value: "fixed_wing", label: "Stałopłat" },
        { value: "rotary_wing", label: "Wiropłat" }
      ],
      validation: z.array(z.string()).min(1, "Wybierz przynajmniej jeden typ drona")
    },
    {
      id: "environmentalConditions",
      label: "Warunki środowiskowe",
      type: "textarea",
      placeholder: "Temperatura, wiatr, opady, widoczność...",
      helpText: "Dokumentacja warunków pogodowych podczas testu"
    },
    {
      id: "detectionRangeTarget",
      label: "Docelowy zasięg detekcji (m)",
      type: "number",
      validation: z.number().positive("Zasięg musi być dodatni")
    },
    {
      id: "trackingAccuracyTarget",
      label: "Docelowa dokładność śledzenia (m)",
      type: "number",
      validation: z.number().positive("Dokładność musi być dodatnia")
    }
  ],
  optionalFields: [
    {
      id: "testProcedure",
      label: "Procedura testowa",
      type: "textarea",
      placeholder: "Szczegółowy opis kroków testowych..."
    },
    {
      id: "equipmentUsed",
      label: "Wykorzystany sprzęt",
      type: "textarea",
      placeholder: "Lista urządzeń C-UAS użytych w teście..."
    }
  ]
};

// Test Report Template
export const testReportTemplate: DocumentTemplate = {
  id: "test_report",
  name: "Raport z Testu DTI",
  description: "Raport wydajnościowy z testów systemów detekcji, śledzenia i identyfikacji dronów",
  category: "testing",
  supportedStandards: ["CWA 18150:2024", "ED-286", "ED-322"],
  requiredFields: [
    {
      id: "testProtocolRef",
      label: "Odniesienie do protokołu testowego",
      type: "text",
      placeholder: "ID lub nazwa protokołu testowego",
      validation: z.string().min(1, "Odniesienie do protokołu jest wymagane")
    },
    {
      id: "testDate",
      label: "Data testu",
      type: "date",
      validation: z.string().min(1, "Data testu jest wymagana")
    },
    {
      id: "detectionRangeAchieved",
      label: "Osiągnięty zasięg detekcji (m)",
      type: "number",
      validation: z.number().positive("Zasięg musi być dodatni")
    },
    {
      id: "trackingAccuracyAchieved",
      label: "Osiągnięta dokładność śledzenia (m)",
      type: "number",
      validation: z.number().positive("Dokładność musi być dodatnia")
    },
    {
      id: "identificationCapability",
      label: "Zdolność identyfikacji",
      type: "select",
      options: [
        { value: "none", label: "Brak identyfikacji" },
        { value: "basic", label: "Podstawowa (wykrycie obecności)" },
        { value: "type", label: "Typ drona (stałopłat/wiropłat)" },
        { value: "model", label: "Model i producent" },
        { value: "full", label: "Pełna (włącznie z ładunkiem)" }
      ],
      validation: z.string().min(1, "Zdolność identyfikacji jest wymagana")
    },
    {
      id: "falsePositiveRate",
      label: "Wskaźnik fałszywych alarmów (%)",
      type: "number",
      validation: z.number().min(0).max(100, "Wskaźnik musi być między 0 a 100")
    },
    {
      id: "falseNegativeRate",
      label: "Wskaźnik pominięć (%)",
      type: "number",
      validation: z.number().min(0).max(100, "Wskaźnik musi być między 0 a 100")
    },
    {
      id: "testResults",
      label: "Wyniki testu i wnioski",
      type: "textarea",
      placeholder: "Szczegółowy opis wyników, obserwacji i wniosków...",
      validation: z.string().min(50, "Wyniki muszą zawierać przynajmniej 50 znaków")
    }
  ],
  optionalFields: [
    {
      id: "recommendations",
      label: "Rekomendacje",
      type: "textarea",
      placeholder: "Zalecenia dotyczące usprawnień systemu..."
    },
    {
      id: "complianceStatus",
      label: "Status zgodności",
      type: "select",
      options: [
        { value: "compliant", label: "Zgodny" },
        { value: "partial", label: "Częściowo zgodny" },
        { value: "non_compliant", label: "Niezgodny" }
      ]
    }
  ]
};

// Operator Training Plan Template
export const operatorTrainingPlanTemplate: DocumentTemplate = {
  id: "operator_training_plan",
  name: "Plan Szkolenia Operatorów C-UAS",
  description: "Plan szkolenia operatorów systemów C-UAS zgodny z ASTM F3482",
  category: "training",
  supportedStandards: ["ASTM F3482", "CWA 18150:2024"],
  requiredFields: [
    {
      id: "organizationName",
      label: "Nazwa organizacji",
      type: "text",
      validation: z.string().min(1, "Nazwa organizacji jest wymagana")
    },
    {
      id: "trainingProgram",
      label: "Program szkolenia",
      type: "text",
      placeholder: "np. Podstawowy Operator C-UAS",
      validation: z.string().min(1, "Program szkolenia jest wymagany")
    },
    {
      id: "duration",
      label: "Czas trwania (godziny)",
      type: "number",
      validation: z.number().positive("Czas trwania musi być dodatni")
    },
    {
      id: "competencies",
      label: "Wymagane kompetencje",
      type: "multiselect",
      options: [
        { value: "dti_operations", label: "Operacje DTI" },
        { value: "risk_assessment", label: "Ocena ryzyka" },
        { value: "legal_framework", label: "Ramy prawne" },
        { value: "emergency_procedures", label: "Procedury awaryjne" },
        { value: "system_maintenance", label: "Konserwacja systemu" },
        { value: "data_analysis", label: "Analiza danych" }
      ],
      validation: z.array(z.string()).min(1, "Wybierz przynajmniej jedną kompetencję")
    },
    {
      id: "certificationRequirements",
      label: "Wymagania certyfikacyjne",
      type: "textarea",
      placeholder: "Warunki uzyskania certyfikatu...",
      validation: z.string().min(20, "Wymagania muszą być opisane")
    }
  ],
  optionalFields: [
    {
      id: "recertificationPeriod",
      label: "Okres recertyfikacji (miesiące)",
      type: "number"
    },
    {
      id: "practicalHours",
      label: "Godziny praktyczne",
      type: "number"
    }
  ]
};

// Compliance Documentation Template
export const complianceDocumentationTemplate: DocumentTemplate = {
  id: "compliance_documentation",
  name: "Dokumentacja Zgodności",
  description: "Kompleksowa dokumentacja zgodności z wybranymi standardami C-UAS",
  category: "compliance",
  supportedStandards: ["CWA 18150:2024", "ED-286", "ED-322", "ASTM F3482", "MIL-STD-810", "MIL-STD-461"],
  requiredFields: [
    {
      id: "organizationName",
      label: "Nazwa organizacji",
      type: "text",
      validation: z.string().min(1, "Nazwa organizacji jest wymagana")
    },
    {
      id: "standardsApplied",
      label: "Stosowane standardy",
      type: "multiselect",
      options: [
        { value: "CWA 18150:2024", label: "CWA 18150:2024 - Metodologia testów C-UAS" },
        { value: "ED-286", label: "ED-286/DO-389 - OSED dla przestrzeni kontrolowanej" },
        { value: "ED-322", label: "ED-322/DO-403 - Wydajność i interoperacyjność detekcji" },
        { value: "ASTM F3482", label: "ASTM F3482 - Szkolenia operatorów" },
        { value: "MIL-STD-810", label: "MIL-STD-810 - Wymagania środowiskowe" },
        { value: "MIL-STD-461", label: "MIL-STD-461 - Wymagania EMI" }
      ],
      validation: z.array(z.string()).min(1, "Wybierz przynajmniej jeden standard")
    },
    {
      id: "complianceScope",
      label: "Zakres zgodności",
      type: "textarea",
      placeholder: "Opis zakresu wdrożenia standardów...",
      validation: z.string().min(50, "Zakres musi być szczegółowo opisany")
    },
    {
      id: "gapAnalysis",
      label: "Analiza luk",
      type: "textarea",
      placeholder: "Zidentyfikowane luki w zgodności i plany naprawcze...",
      helpText: "Dokumentacja niezgodności i działań korygujących"
    }
  ],
  optionalFields: [
    {
      id: "auditDate",
      label: "Data audytu zgodności",
      type: "date"
    },
    {
      id: "auditorName",
      label: "Nazwisko audytora",
      type: "text"
    }
  ]
};

// All templates array
export const documentTemplates: DocumentTemplate[] = [
  dtiPolicyTemplate,
  testProtocolTemplate,
  testReportTemplate,
  operatorTrainingPlanTemplate,
  complianceDocumentationTemplate
];

// Helper to get template by ID
export function getTemplateById(id: DocumentTemplateType): DocumentTemplate | undefined {
  return documentTemplates.find(template => template.id === id);
}

// Helper to get templates by category
export function getTemplatesByCategory(category: string): DocumentTemplate[] {
  return documentTemplates.filter(template => template.category === category);
}

// Helper to get templates by standard
export function getTemplatesByStandard(standard: string): DocumentTemplate[] {
  return documentTemplates.filter(template => 
    template.supportedStandards.includes(standard)
  );
}
