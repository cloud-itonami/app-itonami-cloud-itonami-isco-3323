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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-3323 under ADR-2608130100 and ADR-0093.",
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

export const objPurchaseOrder = defineObject({
  apiName: "PurchaseOrder",
  displayName: "Purchase Order",
  pluralDisplayName: "Purchase Orders",
  description: "A purchase order record created by the ProcurementActor after governor approval, representing a committed procurement commitment to a supplier.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderNumber: str(),
    totalAmount: dbl(),
    currencyCode: str(),
    status: str(),
    isAuthorized: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplierRecord = defineObject({
  apiName: "SupplierRecord",
  displayName: "Supplier Record",
  pluralDisplayName: "Supplier Records",
  description: "A verified supplier entity in the sourcing registry, tracked through the supplier-verification invariant.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    supplierName: str(),
    verificationStatus: str(),
    riskTier: str(),
    lastVerifiedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIntakeRecord = defineObject({
  apiName: "IntakeRecord",
  displayName: "Receiving-Dock Intake Record",
  pluralDisplayName: "Receiving-Dock Intake Records",
  description: "An incoming shipment logged at the receiving dock by the robotics intake system, tagged for inventory and procurement matching.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shipmentTrackingId: str(),
    itemDescription: str(),
    quantityReceived: int(),
    receivedAt: ts(),
    isTagged: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBudgetCeiling = defineObject({
  apiName: "BudgetCeiling",
  displayName: "Budget Ceiling",
  pluralDisplayName: "Budget Ceilings",
  description: "A registered spending limit that the ProcurementGovernor enforces against proposed order amounts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ceilingAmount: dbl(),
    currencyCode: str(),
    effectiveFrom: ts(),
    effectiveTo: ts(),
    isEnforced: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "An audit-ledger entry recording the ProcurementGovernor's gate decision on a proposed order, including escalation or hold outcomes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionCode: str(),
    rationale: str(),
    decidedAt: ts(),
    requiresApproval: bool(),
    isHardStop: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourcingAdvisor = defineObject({
  apiName: "SourcingAdvisor",
  displayName: "Sourcing Advisor",
  pluralDisplayName: "Sourcing Advisors",
  description: "An advisory record produced by the ProcurementAdvisor stage, recommending suppliers and order parameters before governor review.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recommendedSupplierId: str(),
    proposedAmount: dbl(),
    confidenceScore: dbl(),
    advisedAt: ts(),
    isEscalated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOrderToSupplier = defineLink({
  apiName: "orderToSupplier",
  one: {
    object: objPurchaseOrder,
    metadata: {
      apiName: "supplierRecord",
      displayName: "supplierRecord",
      pluralDisplayName: "supplierRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplierRecord,
    metadata: {
      apiName: "orders",
      displayName: "orders",
      pluralDisplayName: "orders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIntakeToOrder = defineLink({
  apiName: "intakeToOrder",
  one: {
    object: objIntakeRecord,
    metadata: {
      apiName: "orders",
      displayName: "orders",
      pluralDisplayName: "orders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPurchaseOrder,
    metadata: {
      apiName: "intakeRecord",
      displayName: "intakeRecord",
      pluralDisplayName: "intakeRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAdvisorToGovernorDecision = defineLink({
  apiName: "advisorToGovernorDecision",
  one: {
    object: objSourcingAdvisor,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "sourcingAdvisor",
      displayName: "sourcingAdvisor",
      pluralDisplayName: "sourcingAdvisor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBudgetCeilingToOrder = defineLink({
  apiName: "budgetCeilingToOrder",
  one: {
    object: objBudgetCeiling,
    metadata: {
      apiName: "orders",
      displayName: "orders",
      pluralDisplayName: "orders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPurchaseOrder,
    metadata: {
      apiName: "budgetCeiling",
      displayName: "budgetCeiling",
      pluralDisplayName: "budgetCeiling",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSupplierToAdvisor = defineLink({
  apiName: "supplierToAdvisor",
  one: {
    object: objSupplierRecord,
    metadata: {
      apiName: "sourcingAdvisors",
      displayName: "sourcingAdvisors",
      pluralDisplayName: "sourcingAdvisors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourcingAdvisor,
    metadata: {
      apiName: "supplierRecord",
      displayName: "supplierRecord",
      pluralDisplayName: "supplierRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCreatePurchaseOrder = defineCreateObjectAction({
  objectType: objPurchaseOrder,
  apiName: "create-purchase-order",
  displayName: "Create Purchase Order",
  description: "Creates a new purchase order record from an approved sourcing advisor recommendation, enforcing budget-ceiling arithmetic before commit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderNumber: reqStr(),
    totalAmount: reqDbl(),
    currencyCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifySupplier = defineCreateObjectAction({
  objectType: objSupplierRecord,
  apiName: "verify-supplier",
  displayName: "Verify Supplier",
  description: "Initiates or completes the supplier-verification workflow, updating verification status and risk tier.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    supplierName: reqStr(),
    verificationStatus: reqStr(),
    riskTier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordDockIntake = defineCreateObjectAction({
  objectType: objIntakeRecord,
  apiName: "record-dock-intake",
  displayName: "Record Dock Intake",
  description: "Logs a new incoming shipment at the receiving dock and triggers inventory tagging.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shipmentTrackingId: reqStr(),
    itemDescription: reqStr(),
    quantityReceived: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "escalate-governor-decision",
  displayName: "Escalate Governor Decision",
  description: "Flags a governor decision for human-in-the-loop approval when the order is near the budget ceiling or requires special authorization.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionCode: reqStr(),
    rationale: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateBudgetCeiling = defineCreateObjectAction({
  objectType: objBudgetCeiling,
  apiName: "update-budget-ceiling",
  displayName: "Update Budget Ceiling",
  description: "Modifies the registered spending limit for a budget period, with audit trail.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ceilingAmount: reqDbl(),
    currencyCode: reqStr(),
    effectiveFrom: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
