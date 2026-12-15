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
  description: "Common governed interface for cloud-itonami/app-itonami-lawfirm under ADR-2608130100 and ADR-0093.",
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

export const objMatter = defineObject({
  apiName: "Matter",
  displayName: "Matter",
  pluralDisplayName: "Matters",
  description: "A legal matter (case) managed by the firm, from intake through resolution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    matterTitle: str(),
    matterStatus: str(),
    practiceArea: str(),
    intakeDate: ts(),
    closingDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAttorney = defineObject({
  apiName: "Attorney",
  displayName: "Attorney",
  pluralDisplayName: "Attorneys",
  description: "A licensed attorney who governs decisions on matters and approves financial actions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    attorneyName: str(),
    licenseNumber: str(),
    isPartner: bool(),
    joinedDate: ts(),
    trustAccountAuthorized: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEngagement = defineObject({
  apiName: "Engagement",
  displayName: "Engagement",
  pluralDisplayName: "Engagements",
  description: "A formal engagement linking an attorney to a matter, establishing the attorney-actor relationship.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    engagementDate: ts(),
    engagementTerms: str(),
    feeStructure: str(),
    isJointEngagement: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConflictScreening = defineObject({
  apiName: "ConflictScreening",
  displayName: "Conflict Screening",
  pluralDisplayName: "Conflict Screenings",
  description: "A conflict-of-interest screening record per matter, enforcing the firm's ethical obligations under professional conduct rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    screeningDate: ts(),
    screeningResult: str(),
    hasConflict: bool(),
    waiverObtained: bool(),
    screeningNotes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeadline = defineObject({
  apiName: "Deadline",
  displayName: "Deadline",
  pluralDisplayName: "Deadlines",
  description: "A court or statutory deadline tracked within a matter, with escalation and compliance monitoring.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    deadlineDate: ts(),
    deadlineType: str(),
    isCompliant: bool(),
    escalationLevel: int(),
    daysRemaining: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTrustEntry = defineObject({
  apiName: "TrustEntry",
  displayName: "Trust Account Entry",
  pluralDisplayName: "Trust Account Entrys",
  description: "An append-only ledger entry for trust account deposits and disbursements, requiring attorney approval for outflows.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryDate: ts(),
    entryType: str(),
    amount: dbl(),
    isApproved: bool(),
    approvingAttorneyId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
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

export const linkEngagementAssignedToAttorney = defineLink({
  apiName: "engagementAssignedToAttorney",
  one: {
    object: objEngagement,
    metadata: {
      apiName: "attorneys",
      displayName: "attorneys",
      pluralDisplayName: "attorneys",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAttorney,
    metadata: {
      apiName: "engagement",
      displayName: "engagement",
      pluralDisplayName: "engagement",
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

export const linkMatterHasDeadlines = defineLink({
  apiName: "matterHasDeadlines",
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

export const linkMatterHasTrustEntries = defineLink({
  apiName: "matterHasTrustEntries",
  one: {
    object: objMatter,
    metadata: {
      apiName: "trustEntries",
      displayName: "trustEntries",
      pluralDisplayName: "trustEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTrustEntry,
    metadata: {
      apiName: "matter",
      displayName: "matter",
      pluralDisplayName: "matter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionOpenMatter = defineCreateObjectAction({
  objectType: objMatter,
  apiName: "open-matter",
  displayName: "Open Matter",
  description: "Creates a new matter record and initiates the intake workflow, setting status to 'intake' and recording the intake date.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    matterTitle: reqStr(),
    matterStatus: reqStr(),
    practiceArea: reqStr(),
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
  description: "Records a conflict-of-interest screening against a matter, capturing the screening result and whether any conflicts were found.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    screeningDate: reqTs(),
    screeningResult: reqStr(),
    hasConflict: reqBool(),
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
  description: "Marks a trust account disbursement entry as approved by an attorney, which is a prerequisite for the disbursement to be executed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entryDate: reqTs(),
    entryType: reqStr(),
    amount: reqDbl(),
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
  description: "Transitions a matter to closed status, records the closing date, and sets isActive to false.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    matterTitle: reqStr(),
    matterStatus: reqStr(),
    practiceArea: reqStr(),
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
  description: "Increases the escalation level of a deadline when it is approaching or has been missed, triggering notification workflows.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    deadlineDate: reqTs(),
    deadlineType: reqStr(),
    isCompliant: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
