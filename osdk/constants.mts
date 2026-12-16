export const REPO_FULL_NAME = "cloud-itonami/app-itonami-lawfirm" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-lawfirm-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.lawfirmpracticeos" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiLawfirm" as const;
export const ONTOLOGY_DISPLAY_NAME = "Law Firm Practice OS" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for a law firm practice management system where attorney decisions are mandatory intermediaries for all operations, enforcing append-only audit trails and structural invariants aroun" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "lawfirmPracticeOsToRepositoryAnchor",
    "fromObject": "Matter",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "lawfirmPracticeOsToCanonicalParent",
    "fromObject": "Matter",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 7 as const;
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
  "TrustEntry": "entityId",
  "Deadline": "entityId",
  "ConflictScreening": "entityId",
  "Engagement": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "open-matter": {
    "objectType": "Matter",
    "primaryKey": "entityId"
  },
  "close-matter": {
    "objectType": "Matter",
    "primaryKey": "entityId"
  },
  "approve-trust-disbursement": {
    "objectType": "TrustEntry",
    "primaryKey": "entityId"
  },
  "escalate-deadline": {
    "objectType": "Deadline",
    "primaryKey": "entityId"
  },
  "perform-conflict-screening": {
    "objectType": "ConflictScreening",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
