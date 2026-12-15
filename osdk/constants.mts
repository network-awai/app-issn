export const REPO_FULL_NAME = "network-awai/app-issn" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-issn-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.issnaiueosjudgment" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppIssn" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISSN AIUEOS Judgment Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISSN serial publication records, AIUEOS phonological judgment artifacts, and their provenance chain within the network-awai dapp ecosystem." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/issn-aiueos-judgment-osdk/1" as const;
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
  "verify-wasm-provenance": {
    "objectType": "ProvenanceRecord",
    "primaryKey": "entityId"
  },
  "emit-publication-event": {
    "objectType": "PublicationEvent",
    "primaryKey": "entityId"
  },
  "lock-registry-entry": {
    "objectType": "RegistryEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
