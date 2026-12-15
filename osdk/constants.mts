export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-8620" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-862-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.isic8620medicaldentalpractice" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic8620" as const;
export const ONTOLOGY_DISPLAY_NAME = "Medical & Dental Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 8620 medical and dental practice activities, modelling encounters, clinician credentials, jurisdiction licensing, treatment administration, and clinical governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/isic-8620-medical-dental-practice-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ClinicalEncounter": "entityId",
  "ClinicianCredential": "entityId",
  "JurisdictionLicense": "entityId",
  "TreatmentAdministration": "entityId",
  "ClinicalGovernanceRecord": "entityId",
  "PracticeFacility": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-clinician-credential": {
    "objectType": "ClinicianCredential",
    "primaryKey": "entityId"
  },
  "initiate-encounter-intake": {
    "objectType": "ClinicalEncounter",
    "primaryKey": "entityId"
  },
  "administer-treatment": {
    "objectType": "TreatmentAdministration",
    "primaryKey": "entityId"
  },
  "conduct-jurisdiction-assessment": {
    "objectType": "JurisdictionLicense",
    "primaryKey": "entityId"
  },
  "open-governance-review": {
    "objectType": "ClinicalGovernanceRecord",
    "primaryKey": "entityId"
  },
  "certify-practice-facility": {
    "objectType": "PracticeFacility",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
