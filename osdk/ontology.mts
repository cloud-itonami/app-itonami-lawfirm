import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMatter = defineObject({
  apiName: "Matter",
  displayName: "Matter",
  pluralDisplayName: "Matters",
  description: "A legal matter representing an engagement lifecycle from intake through resolution, governed by attorney judgment at every transition.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    matterTitle: str(),
    matterStatus: str(),
    openedAt: ts(),
    closedAt: ts(),
    isConflictFree: bool(),
    matterType: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAttorney = defineObject({
  apiName: "Attorney",
  displayName: "Attorney",
  pluralDisplayName: "Attorneys",
  description: "A licensed attorney who must approve all governed actions; no operation proceeds without attorney judgment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    attorneyName: str(),
    barNumber: str(),
    isPartner: bool(),
    joinedAt: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTrustEntry = defineObject({
  apiName: "TrustEntry",
  displayName: "Trust Entry",
  pluralDisplayName: "Trust Entrys",
  description: "An append-only ledger entry for trust funds; disbursement requires explicit attorney approval.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryAmount: dbl(),
    entryDirection: str(),
    isApproved: bool(),
    approvedByAttorneyId: str(),
    recordedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeadline = defineObject({
  apiName: "Deadline",
  displayName: "Deadline",
  pluralDisplayName: "Deadlines",
  description: "A court or contractual deadline attached to a matter, with escalation tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    deadlineDate: ts(),
    deadlineType: str(),
    isEscalated: bool(),
    escalatedAt: ts(),
    isMet: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConflictScreening = defineObject({
  apiName: "ConflictScreening",
  displayName: "Conflict Screening",
  pluralDisplayName: "Conflict Screenings",
  description: "A record of conflict-of-interest screening performed before matter intake.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    screeningResult: str(),
    screenedAt: ts(),
    screenedByAttorneyId: str(),
    hasWaiver: bool(),
    conflictNotes: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEngagement = defineObject({
  apiName: "Engagement",
  displayName: "Engagement",
  pluralDisplayName: "Engagements",
  description: "The formal engagement agreement linking an attorney to a matter, including fee terms and scope.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    engagementScope: str(),
    feeStructure: str(),
    agreedFeeAmount: dbl(),
    signedAt: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMatterHasDeadline = defineLink({
  apiName: "matterHasDeadline",
  one: {
    object: objMatter,
    metadata: {
      apiName: "deadlines",
      displayName: "deadlines",
      pluralDisplayName: "deadlines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeadline,
    metadata: {
      apiName: "matter",
      displayName: "matter",
      pluralDisplayName: "matter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMatterHasConflictScreening = defineLink({
  apiName: "matterHasConflictScreening",
  one: {
    object: objMatter,
    metadata: {
      apiName: "conflictScreenings",
      displayName: "conflictScreenings",
      pluralDisplayName: "conflictScreenings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConflictScreening,
    metadata: {
      apiName: "matter",
      displayName: "matter",
      pluralDisplayName: "matter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMatterHasEngagement = defineLink({
  apiName: "matterHasEngagement",
  one: {
    object: objMatter,
    metadata: {
      apiName: "engagements",
      displayName: "engagements",
      pluralDisplayName: "engagements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEngagement,
    metadata: {
      apiName: "matter",
      displayName: "matter",
      pluralDisplayName: "matter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAttorneyApprovedTrustEntry = defineLink({
  apiName: "attorneyApprovedTrustEntry",
  one: {
    object: objAttorney,
    metadata: {
      apiName: "approvedTrustEntries",
      displayName: "approvedTrustEntries",
      pluralDisplayName: "approvedTrustEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTrustEntry,
    metadata: {
      apiName: "approvingAttorney",
      displayName: "approvingAttorney",
      pluralDisplayName: "approvingAttorney",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAttorneyScreenedConflict = defineLink({
  apiName: "attorneyScreenedConflict",
  one: {
    object: objAttorney,
    metadata: {
      apiName: "screenedConflicts",
      displayName: "screenedConflicts",
      pluralDisplayName: "screenedConflicts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConflictScreening,
    metadata: {
      apiName: "screeningAttorney",
      displayName: "screeningAttorney",
      pluralDisplayName: "screeningAttorney",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "lawfirmPracticeOsToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "lawfirmPracticeOsGovernedRecords",
      displayName: "lawfirmPracticeOsGovernedRecords",
      pluralDisplayName: "lawfirmPracticeOsGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMatter,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "lawfirmPracticeOsToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "lawfirmPracticeOsDomainItems",
      displayName: "lawfirmPracticeOsDomainItems",
      pluralDisplayName: "lawfirmPracticeOsDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMatter,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionOpenMatter = defineCreateObjectAction({
  objectType: objMatter,
  apiName: "open-matter",
  displayName: "Open Matter",
  description: "Opens a new matter, requiring attorney approval and triggering conflict screening.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    matterTitle: reqStr(),
    matterStatus: reqStr(),
    openedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseMatter = defineCreateObjectAction({
  objectType: objMatter,
  apiName: "close-matter",
  displayName: "Close Matter",
  description: "Closes an active matter, requiring attorney approval and final trust reconciliation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    matterTitle: reqStr(),
    matterStatus: reqStr(),
    openedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveTrustDisbursement = defineCreateObjectAction({
  objectType: objTrustEntry,
  apiName: "approve-trust-disbursement",
  displayName: "Approve Trust Disbursement",
  description: "Approves a pending trust disbursement entry; only an attorney can approve.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entryAmount: reqDbl(),
    entryDirection: reqStr(),
    isApproved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateDeadline = defineCreateObjectAction({
  objectType: objDeadline,
  apiName: "escalate-deadline",
  displayName: "Escalate Deadline",
  description: "Escalates a deadline that is approaching or at risk of being missed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    deadlineDate: reqTs(),
    deadlineType: reqStr(),
    isEscalated: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPerformConflictScreening = defineCreateObjectAction({
  objectType: objConflictScreening,
  apiName: "perform-conflict-screening",
  displayName: "Perform Conflict Screening",
  description: "Executes a conflict-of-interest screening for a matter intake.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    screeningResult: reqStr(),
    screenedAt: reqTs(),
    screenedByAttorneyId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
