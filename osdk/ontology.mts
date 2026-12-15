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
  description: "Common governed interface for cloud-itonami/app-itonami-pachinko under ADR-2608130100 and ADR-0093.",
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

export const objTopicEntry = defineObject({
  apiName: "TopicEntry",
  displayName: "Video Topic Entry",
  pluralDisplayName: "Video Topic Entrys",
  description: "A single row in the JSON-LD ItemList catalogue representing one video topic for the Yukkuri Pachinko channel.",
  primaryKeyPropertyApiName: "topicEntryId",
  titlePropertyApiName: "topicEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    topicEntryId: str(),
    topicId: str(),
    topicTitle: str(),
    status: str(),
    videoId: str(),
    youtubeVideoId: str(),
    publishedAt: ts(),
    manifestId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMachineRecord = defineObject({
  apiName: "MachineRecord",
  displayName: "Pachinko/Pachislot Machine",
  pluralDisplayName: "Pachinko/Pachislot Machines",
  description: "A pachinko or pachislot machine model from the source machine database used to generate topics.",
  primaryKeyPropertyApiName: "machineId",
  titlePropertyApiName: "machineId",
  implementsInterfaces: interfaceMapping,
  properties: {
    machineId: str(),
    machineName: str(),
    machineType: str(),
    manufacturer: str(),
    releaseYear: int(),
    isActive: bool(),
    topicEntryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCatalogueManifest = defineObject({
  apiName: "CatalogueManifest",
  displayName: "Catalogue Manifest",
  pluralDisplayName: "Catalogue Manifests",
  description: "Top-level metadata for the JSON-LD ItemList catalogue file, including counts and provenance.",
  primaryKeyPropertyApiName: "manifestId",
  titlePropertyApiName: "manifestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    manifestId: str(),
    cataloguePath: str(),
    topicCount: int(),
    distinctTopicCount: int(),
    duplicateCount: int(),
    fileSizeBytes: int(),
    generatedAt: ts(),
    provenanceId: str(),
    verificationRunId: str(),
    blueprintId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProvenanceRecord = defineObject({
  apiName: "ProvenanceRecord",
  displayName: "Provenance Record",
  pluralDisplayName: "Provenance Records",
  description: "Datom-level provenance entry recording the origin of a repository artifact, including source path and verification status.",
  primaryKeyPropertyApiName: "provenanceId",
  titlePropertyApiName: "provenanceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    provenanceId: str(),
    sourcePath: str(),
    originProject: str(),
    isVerified: bool(),
    recordedAt: ts(),
    commitHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVerificationRun = defineObject({
  apiName: "VerificationRun",
  displayName: "Catalogue Verification Run",
  pluralDisplayName: "Catalogue Verification Runs",
  description: "A single execution of the verify-catalog.kotoba script against the catalogue, recording pass/fail state.",
  primaryKeyPropertyApiName: "verificationRunId",
  titlePropertyApiName: "verificationRunId",
  implementsInterfaces: interfaceMapping,
  properties: {
    verificationRunId: str(),
    scriptPath: str(),
    exitCode: int(),
    isClean: bool(),
    ranAt: ts(),
    violationCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBlueprintRecord = defineObject({
  apiName: "BlueprintRecord",
  displayName: "Blueprint Record",
  pluralDisplayName: "Blueprint Records",
  description: "Classification and domain metadata from blueprint.edn used by the itonami registry.",
  primaryKeyPropertyApiName: "blueprintId",
  titlePropertyApiName: "blueprintId",
  implementsInterfaces: interfaceMapping,
  properties: {
    blueprintId: str(),
    blueprintName: str(),
    isicRev5Code: str(),
    domainSlug: str(),
    language: str(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTopicEntryBelongsToMachine = defineLink({
  apiName: "topicEntryBelongsToMachine",
  one: {
    object: objTopicEntry,
    metadata: {
      apiName: "machineRecord",
      displayName: "machineRecord",
      pluralDisplayName: "machineRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMachineRecord,
    metadata: {
      apiName: "topicEntries",
      displayName: "topicEntries",
      pluralDisplayName: "topicEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "topicEntryId",
});

export const linkCatalogueManifestContainsTopicEntry = defineLink({
  apiName: "catalogueManifestContainsTopicEntry",
  one: {
    object: objCatalogueManifest,
    metadata: {
      apiName: "topicEntries",
      displayName: "topicEntries",
      pluralDisplayName: "topicEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTopicEntry,
    metadata: {
      apiName: "catalogueManifest",
      displayName: "catalogueManifest",
      pluralDisplayName: "catalogueManifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "manifestId",
});

export const linkProvenanceRecordCoversCatalogue = defineLink({
  apiName: "provenanceRecordCoversCatalogue",
  one: {
    object: objProvenanceRecord,
    metadata: {
      apiName: "catalogueManifest",
      displayName: "catalogueManifest",
      pluralDisplayName: "catalogueManifest",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCatalogueManifest,
    metadata: {
      apiName: "provenanceRecords",
      displayName: "provenanceRecords",
      pluralDisplayName: "provenanceRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "provenanceId",
});

export const linkVerificationRunValidatesCatalogue = defineLink({
  apiName: "verificationRunValidatesCatalogue",
  one: {
    object: objVerificationRun,
    metadata: {
      apiName: "catalogueManifest",
      displayName: "catalogueManifest",
      pluralDisplayName: "catalogueManifest",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCatalogueManifest,
    metadata: {
      apiName: "verificationRuns",
      displayName: "verificationRuns",
      pluralDisplayName: "verificationRuns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "verificationRunId",
});

export const linkBlueprintRecordClassifiesCatalogue = defineLink({
  apiName: "blueprintRecordClassifiesCatalogue",
  one: {
    object: objBlueprintRecord,
    metadata: {
      apiName: "catalogueManifest",
      displayName: "catalogueManifest",
      pluralDisplayName: "catalogueManifest",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCatalogueManifest,
    metadata: {
      apiName: "blueprintRecords",
      displayName: "blueprintRecords",
      pluralDisplayName: "blueprintRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "blueprintId",
});

export const actionFlagDuplicateTopicEntry = defineCreateObjectAction({
  objectType: objTopicEntry,
  apiName: "flag-duplicate-topic-entry",
  displayName: "Flag Duplicate Topic Entry",
  description: "Marks a TopicEntry as a duplicate by setting isDuplicate to true when its topicId matches another entry.",
  status: "active",
  parameterConfiguration: {
    topicEntryId: reqStr(),
    topicId: reqStr(),
    topicTitle: reqStr(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishTopicEntry = defineCreateObjectAction({
  objectType: objTopicEntry,
  apiName: "publish-topic-entry",
  displayName: "Publish Topic Entry",
  description: "Updates a TopicEntry from pending status to published, setting videoId, youtubeVideoId, and publishedAt.",
  status: "active",
  parameterConfiguration: {
    topicEntryId: reqStr(),
    topicId: reqStr(),
    topicTitle: reqStr(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunCatalogueVerification = defineCreateObjectAction({
  objectType: objVerificationRun,
  apiName: "run-catalogue-verification",
  displayName: "Run Catalogue Verification",
  description: "Creates a new VerificationRun record capturing the exit code and violation count from verify-catalog.kotoba.",
  status: "active",
  parameterConfiguration: {
    verificationRunId: reqStr(),
    scriptPath: reqStr(),
    exitCode: reqInt(),
    isClean: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyProvenancePath = defineCreateObjectAction({
  objectType: objProvenanceRecord,
  apiName: "verify-provenance-path",
  displayName: "Verify Provenance Path",
  description: "Attempts to resolve the originProject path from this checkout and updates isVerified accordingly.",
  status: "active",
  parameterConfiguration: {
    provenanceId: reqStr(),
    sourcePath: reqStr(),
    originProject: reqStr(),
    isVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterBlueprint = defineCreateObjectAction({
  objectType: objBlueprintRecord,
  apiName: "register-blueprint",
  displayName: "Register Blueprint",
  description: "Creates or updates a BlueprintRecord with ISIC Rev.5 classification and domain metadata from blueprint.edn.",
  status: "active",
  parameterConfiguration: {
    blueprintId: reqStr(),
    blueprintName: reqStr(),
    isicRev5Code: reqStr(),
    domainSlug: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
