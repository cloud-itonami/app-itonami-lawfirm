import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateDeadline {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    daysRemaining: {
      displayName: 'DaysRemaining';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    deadlineDate: {
      displayName: 'DeadlineDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deadlineType: {
      displayName: 'DeadlineType';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    escalationLevel: {
      displayName: 'EscalationLevel';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    isCompliant: {
      displayName: 'IsCompliant';
      multiplicity: false;
      nullable: false;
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
   * Increases the escalation level of a deadline when it is approaching or has been missed, triggering notification workflows.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly daysRemaining?: ActionParam.PrimitiveType<'integer'> | null;

    readonly deadlineDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly deadlineType: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly escalationLevel?: ActionParam.PrimitiveType<'integer'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompliant: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Increases the escalation level of a deadline when it is approaching or has been missed, triggering notification workflows.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateDeadline.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateDeadline.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Increases the escalation level of a deadline when it is approaching or has been missed, triggering notification workflows.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [daysRemaining]
 * @param {ActionParam.PrimitiveType<"timestamp">} deadlineDate
 * @param {ActionParam.PrimitiveType<"string">} deadlineType
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} [escalationLevel]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isCompliant
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface escalateDeadline extends ActionDefinition<escalateDeadline.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateDeadline';
    description: 'Increases the escalation level of a deadline when it is approaching or has been missed, triggering notification workflows.';
    displayName: 'Escalate Deadline';
    modifiedEntities: {
      Deadline: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateDeadline.ParamsDefinition;
    rid: 'ri.action.escalate-deadline';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-deadline';

    signatures: escalateDeadline.Signatures;
  };
  apiName: 'escalateDeadline';
  type: 'action';
  unsanitizedApiName: 'escalate-deadline';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateDeadline: escalateDeadline = {
  apiName: 'escalateDeadline',
  type: 'action',
  unsanitizedApiName: 'escalate-deadline',
  osdkMetadata: $osdkMetadata,
};
