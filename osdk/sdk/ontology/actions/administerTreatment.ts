import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace administerTreatment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    administeredAt: {
      displayName: 'AdministeredAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    administeringClinicianId: {
      displayName: 'AdministeringClinicianId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dosageAmount: {
      displayName: 'DosageAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    encounterRef: {
      displayName: 'EncounterRef';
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
    outcomeStatus: {
      displayName: 'OutcomeStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    procedureCode: {
      displayName: 'ProcedureCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Records the administration of a treatment or procedure during an active clinical encounter.
   */
  export interface Params {
    readonly administeredAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly administeringClinicianId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dosageAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly encounterRef: ActionParam.PrimitiveType<'string'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly outcomeStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly procedureCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records the administration of a treatment or procedure during an active clinical encounter.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: administerTreatment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<administerTreatment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records the administration of a treatment or procedure during an active clinical encounter.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} administeredAt
 * @param {ActionParam.PrimitiveType<"string">} [administeringClinicianId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} [dosageAmount]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} encounterRef
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [outcomeStatus]
 * @param {ActionParam.PrimitiveType<"string">} procedureCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface administerTreatment extends ActionDefinition<administerTreatment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'administerTreatment';
    description: 'Records the administration of a treatment or procedure during an active clinical encounter.';
    displayName: 'Administer Treatment';
    modifiedEntities: {
      TreatmentAdministration: {
        created: true;
        modified: false;
      };
    };
    parameters: administerTreatment.ParamsDefinition;
    rid: 'ri.action.administer-treatment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'administer-treatment';

    signatures: administerTreatment.Signatures;
  };
  apiName: 'administerTreatment';
  type: 'action';
  unsanitizedApiName: 'administer-treatment';
  osdkMetadata: typeof $osdkMetadata;
}

export const administerTreatment: administerTreatment = {
  apiName: 'administerTreatment',
  type: 'action',
  unsanitizedApiName: 'administer-treatment',
  osdkMetadata: $osdkMetadata,
};
