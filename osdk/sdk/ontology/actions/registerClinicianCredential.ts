import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerClinicianCredential {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    clinicianName: {
      displayName: 'ClinicianName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    credentialVerified: {
      displayName: 'CredentialVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    licenseExpiry: {
      displayName: 'LicenseExpiry';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    licenseNumber: {
      displayName: 'LicenseNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    specialty: {
      displayName: 'Specialty';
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
   * Registers a new clinician credential record, initiating the screening and verification workflow for a physician or dentist.
   */
  export interface Params {
    readonly clinicianName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly credentialVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly licenseExpiry?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly licenseNumber: ActionParam.PrimitiveType<'string'>;

    readonly specialty: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new clinician credential record, initiating the screening and verification workflow for a physician or dentist.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerClinicianCredential.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerClinicianCredential.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new clinician credential record, initiating the screening and verification workflow for a physician or dentist.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} clinicianName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} [credentialVerified]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [jurisdictionCode]
 * @param {ActionParam.PrimitiveType<"timestamp">} [licenseExpiry]
 * @param {ActionParam.PrimitiveType<"string">} licenseNumber
 * @param {ActionParam.PrimitiveType<"string">} specialty
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerClinicianCredential extends ActionDefinition<registerClinicianCredential.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerClinicianCredential';
    description: 'Registers a new clinician credential record, initiating the screening and verification workflow for a physician or dentist.';
    displayName: 'Register Clinician Credential';
    modifiedEntities: {
      ClinicianCredential: {
        created: true;
        modified: false;
      };
    };
    parameters: registerClinicianCredential.ParamsDefinition;
    rid: 'ri.action.register-clinician-credential';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-clinician-credential';

    signatures: registerClinicianCredential.Signatures;
  };
  apiName: 'registerClinicianCredential';
  type: 'action';
  unsanitizedApiName: 'register-clinician-credential';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerClinicianCredential: registerClinicianCredential = {
  apiName: 'registerClinicianCredential',
  type: 'action',
  unsanitizedApiName: 'register-clinician-credential',
  osdkMetadata: $osdkMetadata,
};
