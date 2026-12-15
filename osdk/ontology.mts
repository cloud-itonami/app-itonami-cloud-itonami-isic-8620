import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-8620 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objClinicalEncounter = defineObject({
  apiName: "ClinicalEncounter",
  displayName: "Clinical Encounter",
  pluralDisplayName: "Clinical Encounters",
  description: "A patient encounter record within a medical or dental practice, capturing intake, diagnosis, and treatment lifecycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    patientRef: str(),
    encounterType: str(),
    intakeTimestamp: ts(),
    diagnosisCode: str(),
    treatmentPlanned: bool(),
    treatmentAdministered: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objClinicianCredential = defineObject({
  apiName: "ClinicianCredential",
  displayName: "Clinician Credential",
  pluralDisplayName: "Clinician Credentials",
  description: "Credential record for a licensed physician or dentist, including registration status, specialty, and jurisdictional authority.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    clinicianName: str(),
    licenseNumber: str(),
    specialty: str(),
    jurisdictionCode: str(),
    licenseExpiry: ts(),
    credentialVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionLicense = defineObject({
  apiName: "JurisdictionLicense",
  displayName: "Jurisdiction License",
  pluralDisplayName: "Jurisdiction Licenses",
  description: "Licensing assessment record for a practice operating within a specific jurisdiction, tracking regulatory compliance and permit status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    permitNumber: str(),
    permitStatus: str(),
    issuedAt: ts(),
    expiresAt: ts(),
    complianceScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTreatmentAdministration = defineObject({
  apiName: "TreatmentAdministration",
  displayName: "Treatment Administration",
  pluralDisplayName: "Treatment Administrations",
  description: "Record of a specific treatment or procedure administered during a clinical encounter, including materials, dosage, and outcome.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    encounterRef: str(),
    procedureCode: str(),
    administeredAt: ts(),
    administeringClinicianId: str(),
    dosageAmount: dbl(),
    outcomeStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objClinicalGovernanceRecord = defineObject({
  apiName: "ClinicalGovernanceRecord",
  displayName: "Clinical Governance Record",
  pluralDisplayName: "Clinical Governance Records",
  description: "Governance and quality-assurance record for a medical or dental practice, tracking audits, incident reviews, and regulatory obligations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    governorId: str(),
    reviewType: str(),
    reviewStartedAt: ts(),
    reviewCompletedAt: ts(),
    findingsCount: int(),
    remediationRequired: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPracticeFacility = defineObject({
  apiName: "PracticeFacility",
  displayName: "Practice Facility",
  pluralDisplayName: "Practice Facilitys",
  description: "Physical or virtual practice location where medical and dental services are delivered, with equipment and capacity tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    facilityName: str(),
    facilityType: str(),
    capacitySlots: int(),
    equipmentCertified: bool(),
    lastInspectionAt: ts(),
    jurisdictionRef: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEncounterHasTreatment = defineLink({
  apiName: "encounterHasTreatment",
  one: {
    object: objClinicalEncounter,
    metadata: {
      apiName: "treatmentRecords",
      displayName: "treatmentRecords",
      pluralDisplayName: "treatmentRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTreatmentAdministration,
    metadata: {
      apiName: "parentEncounter",
      displayName: "parentEncounter",
      pluralDisplayName: "parentEncounter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTreatmentAdministeredBy = defineLink({
  apiName: "treatmentAdministeredBy",
  one: {
    object: objTreatmentAdministration,
    metadata: {
      apiName: "administeredTreatments",
      displayName: "administeredTreatments",
      pluralDisplayName: "administeredTreatments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClinicianCredential,
    metadata: {
      apiName: "administeringClinician",
      displayName: "administeringClinician",
      pluralDisplayName: "administeringClinician",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFacilityGovernedBy = defineLink({
  apiName: "facilityGovernedBy",
  one: {
    object: objPracticeFacility,
    metadata: {
      apiName: "governingLicenses",
      displayName: "governingLicenses",
      pluralDisplayName: "governingLicenses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJurisdictionLicense,
    metadata: {
      apiName: "governedFacility",
      displayName: "governedFacility",
      pluralDisplayName: "governedFacility",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFacilityHostsEncounter = defineLink({
  apiName: "facilityHostsEncounter",
  one: {
    object: objPracticeFacility,
    metadata: {
      apiName: "hostedEncounters",
      displayName: "hostedEncounters",
      pluralDisplayName: "hostedEncounters",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClinicalEncounter,
    metadata: {
      apiName: "hostFacility",
      displayName: "hostFacility",
      pluralDisplayName: "hostFacility",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernanceCoversFacility = defineLink({
  apiName: "governanceCoversFacility",
  one: {
    object: objClinicalGovernanceRecord,
    metadata: {
      apiName: "coveredFacilities",
      displayName: "coveredFacilities",
      pluralDisplayName: "coveredFacilities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPracticeFacility,
    metadata: {
      apiName: "governanceRecord",
      displayName: "governanceRecord",
      pluralDisplayName: "governanceRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterClinicianCredential = defineCreateObjectAction({
  objectType: objClinicianCredential,
  apiName: "register-clinician-credential",
  displayName: "Register Clinician Credential",
  description: "Registers a new clinician credential record, initiating the screening and verification workflow for a physician or dentist.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    clinicianName: reqStr(),
    licenseNumber: reqStr(),
    specialty: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateEncounterIntake = defineCreateObjectAction({
  objectType: objClinicalEncounter,
  apiName: "initiate-encounter-intake",
  displayName: "Initiate Encounter Intake",
  description: "Creates a new clinical encounter record and begins the patient intake process for a medical or dental visit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    patientRef: reqStr(),
    encounterType: reqStr(),
    intakeTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdministerTreatment = defineCreateObjectAction({
  objectType: objTreatmentAdministration,
  apiName: "administer-treatment",
  displayName: "Administer Treatment",
  description: "Records the administration of a treatment or procedure during an active clinical encounter.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    encounterRef: reqStr(),
    procedureCode: reqStr(),
    administeredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductJurisdictionAssessment = defineCreateObjectAction({
  objectType: objJurisdictionLicense,
  apiName: "conduct-jurisdiction-assessment",
  displayName: "Conduct Jurisdiction Assessment",
  description: "Initiates or updates a regulatory compliance assessment for a practice operating within a specific jurisdiction.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    permitNumber: reqStr(),
    permitStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOpenGovernanceReview = defineCreateObjectAction({
  objectType: objClinicalGovernanceRecord,
  apiName: "open-governance-review",
  displayName: "Open Governance Review",
  description: "Opens a new clinical governance review for a practice facility, triggering audit and quality-assurance workflows.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    governorId: reqStr(),
    reviewType: reqStr(),
    reviewStartedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCertifyPracticeFacility = defineCreateObjectAction({
  objectType: objPracticeFacility,
  apiName: "certify-practice-facility",
  displayName: "Certify Practice Facility",
  description: "Initiates the certification process for a practice facility, verifying equipment and regulatory compliance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    facilityName: reqStr(),
    facilityType: reqStr(),
    capacitySlots: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
