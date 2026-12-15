export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3323" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-332-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.procurementsourcingpractice" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3323" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISCO-3323 Procurement & Sourcing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an independent procurement and sourcing practice managing receiving-dock intake, supplier verification, budget-ceiling enforcement, and purchase-order lifecycle under a governor-" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/procurement-sourcing-practice-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PurchaseOrder": "entityId",
  "SupplierRecord": "entityId",
  "IntakeRecord": "entityId",
  "BudgetCeiling": "entityId",
  "GovernorDecision": "entityId",
  "SourcingAdvisor": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-purchase-order": {
    "objectType": "PurchaseOrder",
    "primaryKey": "entityId"
  },
  "verify-supplier": {
    "objectType": "SupplierRecord",
    "primaryKey": "entityId"
  },
  "record-dock-intake": {
    "objectType": "IntakeRecord",
    "primaryKey": "entityId"
  },
  "escalate-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "update-budget-ceiling": {
    "objectType": "BudgetCeiling",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
