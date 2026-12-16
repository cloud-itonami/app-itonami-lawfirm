import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace closeMatter {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    closedAt: {
      displayName: 'ClosedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isConflictFree: {
      displayName: 'IsConflictFree';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    matterStatus: {
      displayName: 'MatterStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    matterTitle: {
      displayName: 'MatterTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    matterType: {
      displayName: 'MatterType';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    openedAt: {
      displayName: 'OpenedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
   * Closes an active matter, requiring attorney approval and final trust reconciliation.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly closedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConflictFree?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly matterStatus: ActionParam.PrimitiveType<'string'>;

    readonly matterTitle: ActionParam.PrimitiveType<'string'>;

    readonly matterType?: ActionParam.PrimitiveType<'string'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly openedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Closes an active matter, requiring attorney approval and final trust reconciliation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: closeMatter.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<closeMatter.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Closes an active matter, requiring attorney approval and final trust reconciliation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [closedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isConflictFree]
 * @param {ActionParam.PrimitiveType<"string">} matterStatus
 * @param {ActionParam.PrimitiveType<"string">} matterTitle
 * @param {ActionParam.PrimitiveType<"string">} [matterType]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} openedAt
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface closeMatter extends ActionDefinition<closeMatter.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'closeMatter';
    description: 'Closes an active matter, requiring attorney approval and final trust reconciliation.';
    displayName: 'Close Matter';
    modifiedEntities: {
      Matter: {
        created: true;
        modified: false;
      };
    };
    parameters: closeMatter.ParamsDefinition;
    rid: 'ri.action.close-matter';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'close-matter';

    signatures: closeMatter.Signatures;
  };
  apiName: 'closeMatter';
  type: 'action';
  unsanitizedApiName: 'close-matter';
  osdkMetadata: typeof $osdkMetadata;
}

export const closeMatter: closeMatter = {
  apiName: 'closeMatter',
  type: 'action',
  unsanitizedApiName: 'close-matter',
  osdkMetadata: $osdkMetadata,
};
