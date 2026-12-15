import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifySupplier {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastVerifiedAt: {
      displayName: 'LastVerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    riskTier: {
      displayName: 'RiskTier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    supplierName: {
      displayName: 'SupplierName';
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
    verificationStatus: {
      displayName: 'VerificationStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Initiates or completes the supplier-verification workflow, updating verification status and risk tier.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastVerifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly riskTier: ActionParam.PrimitiveType<'string'>;

    readonly supplierName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationStatus: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates or completes the supplier-verification workflow, updating verification status and risk tier.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifySupplier.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifySupplier.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates or completes the supplier-verification workflow, updating verification status and risk tier.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastVerifiedAt]
 * @param {ActionParam.PrimitiveType<"string">} riskTier
 * @param {ActionParam.PrimitiveType<"string">} supplierName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} verificationStatus
 */
export interface verifySupplier extends ActionDefinition<verifySupplier.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifySupplier';
    description: 'Initiates or completes the supplier-verification workflow, updating verification status and risk tier.';
    displayName: 'Verify Supplier';
    modifiedEntities: {
      SupplierRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: verifySupplier.ParamsDefinition;
    rid: 'ri.action.verify-supplier';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-supplier';

    signatures: verifySupplier.Signatures;
  };
  apiName: 'verifySupplier';
  type: 'action';
  unsanitizedApiName: 'verify-supplier';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifySupplier: verifySupplier = {
  apiName: 'verifySupplier',
  type: 'action',
  unsanitizedApiName: 'verify-supplier',
  osdkMetadata: $osdkMetadata,
};
