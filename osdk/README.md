<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-issn — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-issn-v1`
- **Display Name**: ISSN Phonological Judgment Registry
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `issnPhonologicalRegistryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `issnPhonologicalRegistryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `SerialPublication` (PK: `entityId`) — A registered serial publication (journal, periodical, or series) identified by ISSN.
- `PhonologicalJudgment` (PK: `entityId`) — A phonological analysis judgment produced by the AIUEOS WASM engine for a serial publication.
- `WasmArtifact` (PK: `entityId`) — A WebAssembly binary artifact used for phonological judgment computation.
- `ProvenanceRecord` (PK: `entityId`) — A provenance chain record linking a WASM artifact to its build and publication lineage.
- `PublicationEvent` (PK: `entityId`) — An immutable event emitted when a serial publication or judgment reaches a lifecycle state transition.
- `RegistryEntry` (PK: `entityId`) — A registry entry tracking the lifecycle state and governance status of a serial publication.
