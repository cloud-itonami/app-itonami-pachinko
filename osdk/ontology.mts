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

export const objTopicEntry = defineObject({
  apiName: "TopicEntry",
  displayName: "Topic Entry",
  pluralDisplayName: "Topic Entrys",
  description: "A single video topic row from the yukkkuri-pachinko catalogue (576 rows, 531 distinct topicIds).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    topicId: str(),
    machineName: str(),
    topicTitle: str(),
    isDuplicate: bool(),
    cataloguePosition: int(),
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

export const objMachineRecord = defineObject({
  apiName: "MachineRecord",
  displayName: "Machine Record",
  pluralDisplayName: "Machine Records",
  description: "A pachinko or pachislot machine entry from the source machine database.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    machineCode: str(),
    machineType: str(),
    releaseYear: int(),
    topicCount: int(),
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

export const objProvenanceRecord = defineObject({
  apiName: "ProvenanceRecord",
  displayName: "Provenance Record",
  pluralDisplayName: "Provenance Records",
  description: "A datom-level provenance assertion linking the catalogue to its origin repository path.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourcePath: str(),
    originProject: str(),
    isVerified: bool(),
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

export const objBlueprintRecord = defineObject({
  apiName: "BlueprintRecord",
  displayName: "Blueprint Record",
  pluralDisplayName: "Blueprint Records",
  description: "An itonami blueprint.edn registration entry classifying the repository under ISIC Rev.5.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    blueprintId: str(),
    isicRev5Code: str(),
    domainSlug: str(),
    registeredAt: ts(),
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

export const objCatalogueManifest = defineObject({
  apiName: "CatalogueManifest",
  displayName: "Catalogue Manifest",
  pluralDisplayName: "Catalogue Manifests",
  description: "Top-level metadata for the yukkkuri-pachinko-topics.jsonld catalogue file.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cataloguePath: str(),
    totalRows: int(),
    distinctTopicIds: int(),
    fileSizeBytes: int(),
    snapshotCommit: str(),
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

export const objVerificationRun = defineObject({
  apiName: "VerificationRun",
  displayName: "Verification Run",
  pluralDisplayName: "Verification Runs",
  description: "A single execution of the kotoba catalogue verification script (scripts/verify-catalog.kotoba).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    exitCode: int(),
    isClean: bool(),
    violationsFound: int(),
    ranAt: ts(),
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
  manyForeignKeyProperty: "entityId",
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
  manyForeignKeyProperty: "entityId",
});

export const linkProvenanceRecordTracesToBlueprint = defineLink({
  apiName: "provenanceRecordTracesToBlueprint",
  one: {
    object: objProvenanceRecord,
    metadata: {
      apiName: "blueprintRecord",
      displayName: "blueprintRecord",
      pluralDisplayName: "blueprintRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBlueprintRecord,
    metadata: {
      apiName: "provenanceRecords",
      displayName: "provenanceRecords",
      pluralDisplayName: "provenanceRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVerificationRunValidatesManifest = defineLink({
  apiName: "verificationRunValidatesManifest",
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
  manyForeignKeyProperty: "entityId",
});

export const linkBlueprintRecordClassifiesManifest = defineLink({
  apiName: "blueprintRecordClassifiesManifest",
  one: {
    object: objBlueprintRecord,
    metadata: {
      apiName: "catalogueManifests",
      displayName: "catalogueManifests",
      pluralDisplayName: "catalogueManifests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCatalogueManifest,
    metadata: {
      apiName: "blueprintRecord",
      displayName: "blueprintRecord",
      pluralDisplayName: "blueprintRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "pachinkoTopicCatalogueToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "pachinkoTopicCatalogueGovernedRecords",
      displayName: "pachinkoTopicCatalogueGovernedRecords",
      pluralDisplayName: "pachinkoTopicCatalogueGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTopicEntry,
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
  apiName: "pachinkoTopicCatalogueToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "pachinkoTopicCatalogueDomainItems",
      displayName: "pachinkoTopicCatalogueDomainItems",
      pluralDisplayName: "pachinkoTopicCatalogueDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTopicEntry,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionFlagDuplicateTopicEntry = defineCreateObjectAction({
  objectType: objTopicEntry,
  apiName: "flag-duplicate-topic-entry",
  displayName: "Flag Duplicate Topic Entry",
  description: "Marks a TopicEntry as duplicate when its topicId already exists in the catalogue.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    topicId: reqStr(),
    machineName: reqStr(),
    topicTitle: reqStr(),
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
  description: "Promotes a TopicEntry from draft to published state within the catalogue.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    topicId: reqStr(),
    machineName: reqStr(),
    topicTitle: reqStr(),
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
  description: "Creates or updates a BlueprintRecord with ISIC Rev.5 classification for the repository.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    blueprintId: reqStr(),
    isicRev5Code: reqStr(),
    domainSlug: reqStr(),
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
  description: "Executes scripts/verify-catalog.kotoba and records the exit code and violation count.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    exitCode: reqInt(),
    isClean: reqBool(),
    violationsFound: reqInt(),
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
  description: "Attempts to resolve the origin project path and sets isVerified accordingly.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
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
