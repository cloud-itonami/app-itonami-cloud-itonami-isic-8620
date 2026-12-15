import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateEncounterIntake {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    diagnosisCode: {
      displayName: 'DiagnosisCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    encounterType: {
      displayName: 'EncounterType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    intakeTimestamp: {
      displayName: 'IntakeTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    patientRef: {
      displayName: 'PatientRef';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    treatmentAdministered: {
      displayName: 'TreatmentAdministered';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    treatmentPlanned: {
      displayName: 'TreatmentPlanned';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a new clinical encounter record and begins the patient intake process for a medical or dental visit.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly diagnosisCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly encounterType: ActionParam.PrimitiveType<'string'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly patientRef: ActionParam.PrimitiveType<'string'>;

    readonly treatmentAdministered?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly treatmentPlanned?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new clinical encounter record and begins the patient intake process for a medical or dental visit.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateEncounterIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateEncounterIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new clinical encounter record and begins the patient intake process for a medical or dental visit.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [diagnosisCode]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} encounterType
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} intakeTimestamp
 * @param {ActionParam.PrimitiveType<"string">} patientRef
 * @param {ActionParam.PrimitiveType<"boolean">} [treatmentAdministered]
 * @param {ActionParam.PrimitiveType<"boolean">} [treatmentPlanned]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateEncounterIntake extends ActionDefinition<initiateEncounterIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateEncounterIntake';
    description: 'Creates a new clinical encounter record and begins the patient intake process for a medical or dental visit.';
    displayName: 'Initiate Encounter Intake';
    modifiedEntities: {
      ClinicalEncounter: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateEncounterIntake.ParamsDefinition;
    rid: 'ri.action.initiate-encounter-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-encounter-intake';

    signatures: initiateEncounterIntake.Signatures;
  };
  apiName: 'initiateEncounterIntake';
  type: 'action';
  unsanitizedApiName: 'initiate-encounter-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateEncounterIntake: initiateEncounterIntake = {
  apiName: 'initiateEncounterIntake',
  type: 'action',
  unsanitizedApiName: 'initiate-encounter-intake',
  osdkMetadata: $osdkMetadata,
};
