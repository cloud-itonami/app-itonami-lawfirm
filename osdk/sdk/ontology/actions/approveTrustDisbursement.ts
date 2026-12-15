import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveTrustDisbursement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    amount: {
      displayName: 'Amount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    approvingAttorneyId: {
      displayName: 'ApprovingAttorneyId';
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
    entryDate: {
      displayName: 'EntryDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    entryType: {
      displayName: 'EntryType';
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
    isApproved: {
      displayName: 'IsApproved';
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
   * Marks a trust account disbursement entry as approved by an attorney, which is a prerequisite for the disbursement to be executed.
   */
  export interface Params {
    readonly amount: ActionParam.PrimitiveType<'double'>;

    readonly approvingAttorneyId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly entryDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly entryType: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a trust account disbursement entry as approved by an attorney, which is a prerequisite for the disbursement to be executed.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveTrustDisbursement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveTrustDisbursement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a trust account disbursement entry as approved by an attorney, which is a prerequisite for the disbursement to be executed.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} amount
 * @param {ActionParam.PrimitiveType<"string">} [approvingAttorneyId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} entryDate
 * @param {ActionParam.PrimitiveType<"string">} entryType
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveTrustDisbursement extends ActionDefinition<approveTrustDisbursement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveTrustDisbursement';
    description: 'Marks a trust account disbursement entry as approved by an attorney, which is a prerequisite for the disbursement to be executed.';
    displayName: 'Approve Trust Disbursement';
    modifiedEntities: {
      TrustEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: approveTrustDisbursement.ParamsDefinition;
    rid: 'ri.action.approve-trust-disbursement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-trust-disbursement';

    signatures: approveTrustDisbursement.Signatures;
  };
  apiName: 'approveTrustDisbursement';
  type: 'action';
  unsanitizedApiName: 'approve-trust-disbursement';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveTrustDisbursement: approveTrustDisbursement = {
  apiName: 'approveTrustDisbursement',
  type: 'action',
  unsanitizedApiName: 'approve-trust-disbursement',
  osdkMetadata: $osdkMetadata,
};
