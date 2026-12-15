import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateBudgetCeiling {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    ceilingAmount: {
      displayName: 'CeilingAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currencyCode: {
      displayName: 'CurrencyCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    effectiveFrom: {
      displayName: 'EffectiveFrom';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effectiveTo: {
      displayName: 'EffectiveTo';
      multiplicity: false;
      nullable: true;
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
    isEnforced: {
      displayName: 'IsEnforced';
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
   * Modifies the registered spending limit for a budget period, with audit trail.
   */
  export interface Params {
    readonly ceilingAmount: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currencyCode: ActionParam.PrimitiveType<'string'>;

    readonly effectiveFrom: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveTo?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEnforced?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Modifies the registered spending limit for a budget period, with audit trail.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateBudgetCeiling.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateBudgetCeiling.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Modifies the registered spending limit for a budget period, with audit trail.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} ceilingAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currencyCode
 * @param {ActionParam.PrimitiveType<"timestamp">} effectiveFrom
 * @param {ActionParam.PrimitiveType<"timestamp">} [effectiveTo]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEnforced]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateBudgetCeiling extends ActionDefinition<updateBudgetCeiling.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateBudgetCeiling';
    description: 'Modifies the registered spending limit for a budget period, with audit trail.';
    displayName: 'Update Budget Ceiling';
    modifiedEntities: {
      BudgetCeiling: {
        created: true;
        modified: false;
      };
    };
    parameters: updateBudgetCeiling.ParamsDefinition;
    rid: 'ri.action.update-budget-ceiling';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-budget-ceiling';

    signatures: updateBudgetCeiling.Signatures;
  };
  apiName: 'updateBudgetCeiling';
  type: 'action';
  unsanitizedApiName: 'update-budget-ceiling';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateBudgetCeiling: updateBudgetCeiling = {
  apiName: 'updateBudgetCeiling',
  type: 'action',
  unsanitizedApiName: 'update-budget-ceiling',
  osdkMetadata: $osdkMetadata,
};
