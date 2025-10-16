import { db } from "./db";
import { standards, standardScenarios } from "@shared/schema";

// C-UAS Standards seed data
export const standardsData = [
  {
    code: "CWA 18150:2024",
    title: "Unmanned aircraft systems - Counter UAS - Testing methodology",
    description: "CEN Workshop Agreement definiujący standardową metodologię testów systemów DTI (detekcja, śledzenie, identyfikacja) dla systemów C-UAS. Opracowany w ramach projektu COURAGEOUS.",
    category: "testing",
    organization: "CEN-CENELEC",
    publicationDate: new Date("2024-10-01"),
    applicableScenarios: ["prison", "airport", "nuclear", "government", "stadium", "concert", "rally", "summit", "land_border", "maritime_border"],
    documentContent: JSON.stringify({
      scope: "DTI testing methodology for C-UAS systems",
      limitations: "Does not cover mitigation/neutralization methods",
      keyAreas: ["Detection", "Tracking", "Identification", "Risk Assessment", "Performance Metrics"]
    })
  },
  {
    code: "ED-286 / DO-389",
    title: "OSED for C-UAS in Controlled Airspace",
    description: "Operational Services and Environment Definition dla systemów C-UAS w przestrzeni kontrolowanej, opracowany przez EUROCAE/EUROCONTROL.",
    category: "operational",
    organization: "EUROCAE/EUROCONTROL",
    applicableScenarios: ["airport"],
    documentContent: JSON.stringify({
      scope: "Operational requirements for airports and controlled airspace",
      focus: "Integration with air traffic control systems"
    })
  },
  {
    code: "ED-322 / DO-403",
    title: "UAS Detection Performance and Interoperability",
    description: "Wymagania wydajności i interoperacyjności dla systemów detekcji UAS w przestrzeni lotniczej.",
    category: "operational",
    organization: "EUROCAE/EUROCONTROL",
    applicableScenarios: ["airport"],
    documentContent: JSON.stringify({
      scope: "Performance requirements for UAS detection",
      focus: "Interoperability between different C-UAS systems"
    })
  },
  {
    code: "ASTM F3482",
    title: "Standard Practice for C-UAS Operator Training",
    description: "Standard ASTM definiujący wymagania szkoleniowe i certyfikacyjne dla operatorów systemów C-UAS.",
    category: "certification",
    organization: "ASTM International",
    applicableScenarios: ["prison", "airport", "nuclear", "government", "stadium", "concert", "rally", "summit", "land_border", "maritime_border"],
    documentContent: JSON.stringify({
      scope: "Training and certification requirements",
      competencies: ["DTI Operations", "Risk Assessment", "Legal Framework", "Emergency Procedures"]
    })
  },
  {
    code: "MIL-STD-810",
    title: "Environmental Engineering Considerations",
    description: "Standard wojskowy dotyczący wymagań środowiskowych dla systemów C-UAS (odporność na temperatury, drgania, wilgotność).",
    category: "military",
    organization: "US Department of Defense",
    applicableScenarios: ["prison", "nuclear", "government", "land_border", "maritime_border"],
    documentContent: JSON.stringify({
      scope: "Environmental testing requirements",
      tests: ["Temperature extremes", "Vibration", "Humidity", "Salt fog", "Shock"]
    })
  },
  {
    code: "MIL-STD-461",
    title: "Electromagnetic Interference Requirements",
    description: "Standard wojskowy dotyczący wymagań odporności elektromagnetycznej dla systemów C-UAS.",
    category: "military",
    organization: "US Department of Defense",
    applicableScenarios: ["prison", "airport", "nuclear", "government", "stadium", "summit"],
    documentContent: JSON.stringify({
      scope: "EMI/EMC requirements",
      focus: "Electromagnetic compatibility and interference resistance"
    })
  }
];

// 10 Standard Scenarios from CWA 18150:2024
export const scenariosData = [
  {
    code: "SC1",
    name: "Więzienie",
    category: "critical_infrastructure",
    description: "Ochrona jednostek penitencjarnych przed dostarczaniem nielegalnych przedmiotów (narkotyki, telefony, broń) przez drony.",
    threatLevel: "high",
    operationalNeeds: JSON.stringify({
      detectionRange: "1-5 km",
      responseTime: "< 2 min",
      coverage: "360° around perimeter",
      operatingHours: "24/7",
      weatherConditions: "All weather",
      operators: "2-4 personel"
    }),
    functionalRequirements: JSON.stringify({
      detection: "Multi-sensor fusion (radar, RF, cameras)",
      tracking: "Automatic tracking with handover between sensors",
      identification: "Drone type and payload detection",
      alerting: "Immediate notification to security personnel",
      integration: "Connect with prison security systems"
    }),
    performanceRequirements: JSON.stringify({
      detectionProbability: "> 95%",
      falseAlarmRate: "< 5%",
      trackingAccuracy: "< 5m CEP",
      identificationAccuracy: "> 90%",
      systemAvailability: "> 99%"
    }),
    riskFactors: JSON.stringify({
      droneType: ["Small quadcopters", "Fixed-wing"],
      payload: ["< 2kg contraband"],
      flightProfile: ["Low altitude", "Night operations", "Autonomous"],
      environment: ["Urban", "Weather variations"]
    })
  },
  {
    code: "SC2",
    name: "Lotnisko",
    category: "critical_infrastructure",
    description: "Ochrona przestrzeni powietrznej lotniska przed incydentami z dronami, zapewnienie bezpieczeństwa operacji lotniczych.",
    threatLevel: "critical",
    operationalNeeds: JSON.stringify({
      detectionRange: "5-10 km",
      responseTime: "< 1 min",
      coverage: "Full airport perimeter + approach paths",
      operatingHours: "24/7",
      weatherConditions: "All weather",
      operators: "4-6 personel"
    }),
    functionalRequirements: JSON.stringify({
      detection: "Long-range radar + EO/IR cameras",
      tracking: "Multi-target tracking (>10 simultaneous)",
      identification: "Cooperative (ADS-B) + non-cooperative",
      integration: "ATC system integration, NOTAM automation",
      mitigation: "Coordination with law enforcement"
    }),
    performanceRequirements: JSON.stringify({
      detectionProbability: "> 98%",
      falseAlarmRate: "< 2%",
      trackingAccuracy: "< 3m CEP",
      identificationTime: "< 30s",
      systemAvailability: "> 99.9%"
    }),
    riskFactors: JSON.stringify({
      droneType: ["All categories", "Fixed-wing", "Multirotor"],
      payload: ["Camera (espionage)", "None (hobbyist)"],
      flightProfile: ["High altitude", "Fast speed", "Autonomous"],
      environment: ["Open airspace", "High air traffic density"]
    })
  },
  {
    code: "SC3",
    name: "Elektrownia nuklearna",
    category: "critical_infrastructure",
    description: "Ochrona infrastruktury nuklearnej przed zagrożeniami dronowymi, w tym rozpoznaniem, atakiem lub sabotażem.",
    threatLevel: "critical",
    operationalNeeds: JSON.stringify({
      detectionRange: "3-8 km",
      responseTime: "< 90s",
      coverage: "360° + vertical coverage",
      operatingHours: "24/7",
      weatherConditions: "All weather",
      operators: "3-5 personel + security team"
    }),
    functionalRequirements: JSON.stringify({
      detection: "Multi-layer: radar, RF, acoustic, cameras",
      tracking: "Persistent tracking with redundancy",
      identification: "Advanced classification (friend/foe)",
      mitigation: "Active countermeasures capability",
      integration: "Nuclear facility security systems"
    }),
    performanceRequirements: JSON.stringify({
      detectionProbability: "> 99%",
      falseAlarmRate: "< 1%",
      trackingAccuracy: "< 2m CEP",
      identificationAccuracy: "> 95%",
      systemAvailability: "> 99.99%"
    }),
    riskFactors: JSON.stringify({
      droneType: ["Weaponized", "Surveillance", "Swarms"],
      payload: ["Explosives", "Chemical/Radiological sensors"],
      flightProfile: ["Low-observable", "Autonomous", "Coordinated attack"],
      environment: ["Restricted airspace", "High security zone"]
    })
  },
  {
    code: "SC4",
    name: "Budynki rządowe",
    category: "critical_infrastructure",
    description: "Ochrona budynków administracji państwowej przed rozpoznaniem, podsłuchem lub atakami z użyciem dronów.",
    threatLevel: "high",
    operationalNeeds: JSON.stringify({
      detectionRange: "2-5 km",
      responseTime: "< 2 min",
      coverage: "Building perimeter + roof access",
      operatingHours: "During office hours + events",
      weatherConditions: "All weather",
      operators: "2-3 personel"
    }),
    functionalRequirements: JSON.stringify({
      detection: "RF detection + cameras + radar",
      tracking: "Automatic tracking with PTZ cameras",
      identification: "Drone type and intent assessment",
      alerting: "Security forces + VIP protection",
      integration: "Building security management system"
    }),
    performanceRequirements: JSON.stringify({
      detectionProbability: "> 95%",
      falseAlarmRate: "< 5%",
      trackingAccuracy: "< 5m CEP",
      identificationTime: "< 45s",
      systemAvailability: "> 98%"
    }),
    riskFactors: JSON.stringify({
      droneType: ["Small surveillance drones", "Weaponized micro-drones"],
      payload: ["Cameras", "Listening devices", "Explosives"],
      flightProfile: ["Urban canyon flight", "Window approach"],
      environment: ["Dense urban", "RF interference"]
    })
  },
  {
    code: "SC5",
    name: "Stadion",
    category: "public_events",
    description: "Ochrona wydarzeń sportowych przed incydentami dronowymi, zapewnienie bezpieczeństwa kibiców i zawodników.",
    threatLevel: "medium",
    operationalNeeds: JSON.stringify({
      detectionRange: "1-3 km",
      responseTime: "< 3 min",
      coverage: "Stadium perimeter + no-fly zone",
      operatingHours: "Event duration + 2h buffer",
      weatherConditions: "Fair weather operations",
      operators: "2-3 personel"
    }),
    functionalRequirements: JSON.stringify({
      detection: "RF + visual detection",
      tracking: "Multi-target tracking",
      identification: "Drone vs. authorized aircraft",
      alerting: "Event security + law enforcement",
      mitigation: "Non-kinetic countermeasures"
    }),
    performanceRequirements: JSON.stringify({
      detectionProbability: "> 90%",
      falseAlarmRate: "< 10%",
      trackingAccuracy: "< 10m CEP",
      identificationTime: "< 60s",
      systemAvailability: "> 95%"
    }),
    riskFactors: JSON.stringify({
      droneType: ["Consumer drones", "Racing drones"],
      payload: ["Cameras", "Banners", "Projectiles"],
      flightProfile: ["Hobbyist flight", "Deliberate intrusion"],
      environment: ["Large crowds", "Electromagnetic interference"]
    })
  },
  {
    code: "SC6",
    name: "Koncert plenerowy",
    category: "public_events",
    description: "Zabezpieczenie koncertów plenerowych przed incydentami dronowymi, ochrona artystów i publiczności.",
    threatLevel: "medium",
    operationalNeeds: JSON.stringify({
      detectionRange: "1-3 km",
      responseTime: "< 3 min",
      coverage: "Event area + buffer zone",
      operatingHours: "Event duration",
      weatherConditions: "Fair weather",
      operators: "2 personel"
    }),
    functionalRequirements: JSON.stringify({
      detection: "RF monitoring + cameras",
      tracking: "Basic tracking capability",
      identification: "Drone type detection",
      alerting: "Event security team",
      mitigation: "Awareness and monitoring"
    }),
    performanceRequirements: JSON.stringify({
      detectionProbability: "> 85%",
      falseAlarmRate: "< 15%",
      trackingAccuracy: "< 15m CEP",
      identificationTime: "< 90s",
      systemAvailability: "> 90%"
    }),
    riskFactors: JSON.stringify({
      droneType: ["Consumer drones"],
      payload: ["Cameras (paparazzi)"],
      flightProfile: ["Recreational", "Photography"],
      environment: ["Outdoor", "Temporary setup"]
    })
  },
  {
    code: "SC7",
    name: "Wiec polityczny",
    category: "public_events",
    description: "Ochrona wieców i zgromadzeń politycznych przed zagrożeniami dronowymi, zabezpieczenie VIP i uczestników.",
    threatLevel: "high",
    operationalNeeds: JSON.stringify({
      detectionRange: "2-4 km",
      responseTime: "< 2 min",
      coverage: "Rally area + approach routes",
      operatingHours: "Event duration + setup/breakdown",
      weatherConditions: "All weather",
      operators: "3-4 personel + security detail"
    }),
    functionalRequirements: JSON.stringify({
      detection: "Multi-sensor (radar, RF, cameras)",
      tracking: "Persistent tracking",
      identification: "Threat classification",
      alerting: "VIP protection + law enforcement",
      mitigation: "Active countermeasures ready"
    }),
    performanceRequirements: JSON.stringify({
      detectionProbability: "> 95%",
      falseAlarmRate: "< 5%",
      trackingAccuracy: "< 5m CEP",
      identificationTime: "< 30s",
      systemAvailability: "> 98%"
    }),
    riskFactors: JSON.stringify({
      droneType: ["Weaponized", "Surveillance"],
      payload: ["Explosives", "Cameras", "Projectiles"],
      flightProfile: ["Deliberate attack", "Intelligence gathering"],
      environment: ["Urban/outdoor", "High-profile target"]
    })
  },
  {
    code: "SC8",
    name: "Szczyt międzynarodowy",
    category: "public_events",
    description: "Zabezpieczenie szczytów i spotkań międzynarodowych przed zagrożeniami dronowymi, najwyższa ochrona VIP.",
    threatLevel: "critical",
    operationalNeeds: JSON.stringify({
      detectionRange: "5-10 km",
      responseTime: "< 60s",
      coverage: "Full venue + extended perimeter",
      operatingHours: "72h continuous",
      weatherConditions: "All weather",
      operators: "5-8 personel + dedicated security"
    }),
    functionalRequirements: JSON.stringify({
      detection: "Advanced multi-layer detection",
      tracking: "Precision tracking with redundancy",
      identification: "Advanced threat assessment",
      mitigation: "Full countermeasure suite",
      integration: "National security systems"
    }),
    performanceRequirements: JSON.stringify({
      detectionProbability: "> 99%",
      falseAlarmRate: "< 1%",
      trackingAccuracy: "< 2m CEP",
      identificationTime: "< 20s",
      systemAvailability: "> 99.9%"
    }),
    riskFactors: JSON.stringify({
      droneType: ["Advanced weaponized", "Stealth", "Swarms"],
      payload: ["Explosives", "CBRN", "Surveillance"],
      flightProfile: ["Coordinated attack", "Low-observable"],
      environment: ["High-security zone", "International threat actors"]
    })
  },
  {
    code: "SC9",
    name: "Granica lądowa",
    category: "border_protection",
    description: "Ochrona granicy lądowej przed przemytem i nielegalnym przekraczaniem granicy z użyciem dronów.",
    threatLevel: "high",
    operationalNeeds: JSON.stringify({
      detectionRange: "3-8 km",
      responseTime: "< 5 min",
      coverage: "Border section monitoring",
      operatingHours: "24/7",
      weatherConditions: "All weather",
      operators: "2-3 personel per sector"
    }),
    functionalRequirements: JSON.stringify({
      detection: "Long-range radar + thermal cameras",
      tracking: "Persistent tracking across sectors",
      identification: "Payload and origin detection",
      alerting: "Border guard + customs",
      integration: "Border surveillance system"
    }),
    performanceRequirements: JSON.stringify({
      detectionProbability: "> 92%",
      falseAlarmRate: "< 8%",
      trackingAccuracy: "< 8m CEP",
      identificationTime: "< 60s",
      systemAvailability: "> 95%"
    }),
    riskFactors: JSON.stringify({
      droneType: ["Cargo drones", "Long-range fixed-wing"],
      payload: ["Contraband", "Illegal migrants documentation"],
      flightProfile: ["Cross-border", "Night operations", "Autonomous"],
      environment: ["Remote terrain", "Weather extremes"]
    })
  },
  {
    code: "SC10",
    name: "Granica morska",
    category: "border_protection",
    description: "Ochrona granicy morskiej i portów przed działaniami dronowymi, w tym przemytem morskim i rozpoznaniem.",
    threatLevel: "high",
    operationalNeeds: JSON.stringify({
      detectionRange: "5-12 km",
      responseTime: "< 5 min",
      coverage: "Coastal + maritime zone",
      operatingHours: "24/7",
      weatherConditions: "Maritime conditions",
      operators: "2-4 personel + coast guard coordination"
    }),
    functionalRequirements: JSON.stringify({
      detection: "Maritime radar + long-range EO/IR",
      tracking: "Multi-target over water",
      identification: "Vessel association + payload",
      alerting: "Coast guard + navy",
      integration: "Maritime surveillance systems"
    }),
    performanceRequirements: JSON.stringify({
      detectionProbability: "> 90%",
      falseAlarmRate: "< 10%",
      trackingAccuracy: "< 10m CEP",
      identificationTime: "< 90s",
      systemAvailability: "> 93%"
    }),
    riskFactors: JSON.stringify({
      droneType: ["Maritime drones", "Long-endurance"],
      payload: ["Contraband", "Surveillance equipment"],
      flightProfile: ["Low altitude over water", "Ship-to-shore"],
      environment: ["Maritime clutter", "Weather challenges", "Salt corrosion"]
    })
  }
];

// Seed function to populate standards and scenarios
export async function seedStandards() {
  try {
    console.log("Seeding C-UAS standards...");
    
    for (const standard of standardsData) {
      await db.insert(standards).values(standard).onConflictDoNothing();
    }
    
    console.log("Seeding standard scenarios...");
    
    for (const scenario of scenariosData) {
      await db.insert(standardScenarios).values(scenario).onConflictDoNothing();
    }
    
    console.log("Standards and scenarios seeded successfully!");
  } catch (error) {
    console.error("Error seeding standards:", error);
    throw error;
  }
}
