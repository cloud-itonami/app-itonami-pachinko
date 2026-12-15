export const REPO_FULL_NAME = "cloud-itonami/app-itonami-pachinko" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-pachinko-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.pachinkotopiccatalogue" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiPachinko" as const;
export const ONTOLOGY_DISPLAY_NAME = "Yukkuri Pachinko Topic Catalogue" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the 576-line video topic catalogue generated from pachinko/pachislot machine databases for the @yukkuri-pachinkoch YouTube channel, tracking topics, machines, provenance, and verification" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/pachinko-topic-catalogue-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TopicEntry": "topicEntryId",
  "MachineRecord": "machineId",
  "CatalogueManifest": "manifestId",
  "ProvenanceRecord": "provenanceId",
  "VerificationRun": "verificationRunId",
  "BlueprintRecord": "blueprintId"
} as const;
export const ACTION_BINDINGS = {
  "flag-duplicate-topic-entry": {
    "objectType": "TopicEntry",
    "primaryKey": "topicEntryId"
  },
  "publish-topic-entry": {
    "objectType": "TopicEntry",
    "primaryKey": "topicEntryId"
  },
  "run-catalogue-verification": {
    "objectType": "VerificationRun",
    "primaryKey": "verificationRunId"
  },
  "verify-provenance-path": {
    "objectType": "ProvenanceRecord",
    "primaryKey": "provenanceId"
  },
  "register-blueprint": {
    "objectType": "BlueprintRecord",
    "primaryKey": "blueprintId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
