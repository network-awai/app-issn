export const REPO_FULL_NAME = "network-awai/app-issn" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-issn-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.issnphonologicalregistry" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppIssn" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISSN Phonological Judgment Registry" as const;
export const ONTOLOGY_SUMMARY = "Ontology governing ISSN serial publications, phonological judgments, WASM artifact provenance, and publication event lifecycle for the AIUEOS dapp." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "issnPhonologicalRegistryToRepositoryAnchor",
    "fromObject": "SerialPublication",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "issnPhonologicalRegistryToCanonicalParent",
    "fromObject": "SerialPublication",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/issn-phonological-registry-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SerialPublication": "entityId",
  "PhonologicalJudgment": "entityId",
  "WasmArtifact": "entityId",
  "ProvenanceRecord": "entityId",
  "PublicationEvent": "entityId",
  "RegistryEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-serial-publication": {
    "objectType": "SerialPublication",
    "primaryKey": "entityId"
  },
  "approve-phonological-judgment": {
    "objectType": "PhonologicalJudgment",
    "primaryKey": "entityId"
  },
  "lock-registry-entry": {
    "objectType": "RegistryEntry",
    "primaryKey": "entityId"
  },
  "emit-publication-event": {
    "objectType": "PublicationEvent",
    "primaryKey": "entityId"
  },
  "verify-wasm-provenance": {
    "objectType": "WasmArtifact",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
