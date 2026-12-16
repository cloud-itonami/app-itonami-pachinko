<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-pachinko — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-pachinko-v1`
- **Display Name**: Yukkuri Pachinko Topic Catalogue
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `pachinkoTopicCatalogueToRepositoryAnchor` -> `gov.RepositoryAnchor`, `pachinkoTopicCatalogueToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `TopicEntry` (PK: `entityId`) — A single video topic row from the yukkkuri-pachinko catalogue (576 rows, 531 distinct topicIds).
- `MachineRecord` (PK: `entityId`) — A pachinko or pachislot machine entry from the source machine database.
- `ProvenanceRecord` (PK: `entityId`) — A datom-level provenance assertion linking the catalogue to its origin repository path.
- `BlueprintRecord` (PK: `entityId`) — An itonami blueprint.edn registration entry classifying the repository under ISIC Rev.5.
- `CatalogueManifest` (PK: `entityId`) — Top-level metadata for the yukkkuri-pachinko-topics.jsonld catalogue file.
- `VerificationRun` (PK: `entityId`) — A single execution of the kotoba catalogue verification script (scripts/verify-catalog.kotoba).
