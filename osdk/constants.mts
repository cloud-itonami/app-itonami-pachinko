export const REPO_FULL_NAME = "cloud-itonami/app-itonami-pachinko" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-pachinko-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.pachinkotopiccatalogue" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiPachinko" as const;
export const ONTOLOGY_DISPLAY_NAME = "Yukkuri Pachinko Topic Catalogue" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the yukkkuri-pachinko video topic catalogue, its machine records, provenance chain, blueprint registration, and verification runs." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "pachinkoTopicCatalogueToRepositoryAnchor",
    "fromObject": "TopicEntry",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "pachinkoTopicCatalogueToCanonicalParent",
    "fromObject": "TopicEntry",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/pachinko-topic-catalogue-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TopicEntry": "entityId",
  "MachineRecord": "entityId",
  "ProvenanceRecord": "entityId",
  "BlueprintRecord": "entityId",
  "CatalogueManifest": "entityId",
  "VerificationRun": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "flag-duplicate-topic-entry": {
    "objectType": "TopicEntry",
    "primaryKey": "entityId"
  },
  "publish-topic-entry": {
    "objectType": "TopicEntry",
    "primaryKey": "entityId"
  },
  "register-blueprint": {
    "objectType": "BlueprintRecord",
    "primaryKey": "entityId"
  },
  "run-catalogue-verification": {
    "objectType": "VerificationRun",
    "primaryKey": "entityId"
  },
  "verify-provenance-path": {
    "objectType": "ProvenanceRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
