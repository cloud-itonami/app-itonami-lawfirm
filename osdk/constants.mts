export const REPO_FULL_NAME = "cloud-itonami/app-itonami-lawfirm" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-lawfirm-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.lawfirmpracticeos" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiLawfirm" as const;
export const ONTOLOGY_DISPLAY_NAME = "Law Firm Practice OS" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for a law firm practice management system that records attorney decisions, enforces conflict-of-interest screening, tracks deadlines, and maintains an append-only ledger of all matte" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/lawfirm-practice-os-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Matter": "entityId",
  "Attorney": "entityId",
  "Engagement": "entityId",
  "ConflictScreening": "entityId",
  "Deadline": "entityId",
  "TrustEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "open-matter": {
    "objectType": "Matter",
    "primaryKey": "entityId"
  },
  "perform-conflict-screening": {
    "objectType": "ConflictScreening",
    "primaryKey": "entityId"
  },
  "approve-trust-disbursement": {
    "objectType": "TrustEntry",
    "primaryKey": "entityId"
  },
  "close-matter": {
    "objectType": "Matter",
    "primaryKey": "entityId"
  },
  "escalate-deadline": {
    "objectType": "Deadline",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
