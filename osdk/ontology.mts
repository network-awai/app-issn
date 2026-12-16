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

export const objSerialPublication = defineObject({
  apiName: "SerialPublication",
  displayName: "Serial Publication",
  pluralDisplayName: "Serial Publications",
  description: "A registered serial publication (journal, periodical, or series) identified by ISSN.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    issnValue: str(),
    title: str(),
    publicationLanguage: str(),
    registrationTimestamp: ts(),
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

export const objPhonologicalJudgment = defineObject({
  apiName: "PhonologicalJudgment",
  displayName: "Phonological Judgment",
  pluralDisplayName: "Phonological Judgments",
  description: "A phonological analysis judgment produced by the AIUEOS WASM engine for a serial publication.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    judgmentDigest: str(),
    confidenceScore: dbl(),
    judgmentTimestamp: ts(),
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

export const objWasmArtifact = defineObject({
  apiName: "WasmArtifact",
  displayName: "WASM Artifact",
  pluralDisplayName: "WASM Artifacts",
  description: "A WebAssembly binary artifact used for phonological judgment computation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactDigest: str(),
    artifactSizeBytes: int(),
    buildTimestamp: ts(),
    isVerified: bool(),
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
  description: "A provenance chain record linking a WASM artifact to its build and publication lineage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceCommitHash: str(),
    provenanceChainDepth: int(),
    attestationTimestamp: ts(),
    chainIntact: bool(),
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

export const objPublicationEvent = defineObject({
  apiName: "PublicationEvent",
  displayName: "Publication Event",
  pluralDisplayName: "Publication Events",
  description: "An immutable event emitted when a serial publication or judgment reaches a lifecycle state transition.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventType: str(),
    eventTimestamp: ts(),
    eventPayloadDigest: str(),
    isImmutable: bool(),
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

export const objRegistryEntry = defineObject({
  apiName: "RegistryEntry",
  displayName: "Registry Entry",
  pluralDisplayName: "Registry Entrys",
  description: "A registry entry tracking the lifecycle state and governance status of a serial publication.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryStatus: str(),
    governanceLevel: str(),
    lastModifiedTimestamp: ts(),
    isLocked: bool(),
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

export const linkHasPhonologicalJudgment = defineLink({
  apiName: "hasPhonologicalJudgment",
  one: {
    object: objSerialPublication,
    metadata: {
      apiName: "judgments",
      displayName: "judgments",
      pluralDisplayName: "judgments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPhonologicalJudgment,
    metadata: {
      apiName: "serialPublication",
      displayName: "serialPublication",
      pluralDisplayName: "serialPublication",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWasProducedByArtifact = defineLink({
  apiName: "wasProducedByArtifact",
  one: {
    object: objPhonologicalJudgment,
    metadata: {
      apiName: "artifacts",
      displayName: "artifacts",
      pluralDisplayName: "artifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWasmArtifact,
    metadata: {
      apiName: "phonologicalJudgment",
      displayName: "phonologicalJudgment",
      pluralDisplayName: "phonologicalJudgment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHasProvenanceChain = defineLink({
  apiName: "hasProvenanceChain",
  one: {
    object: objWasmArtifact,
    metadata: {
      apiName: "provenanceRecords",
      displayName: "provenanceRecords",
      pluralDisplayName: "provenanceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProvenanceRecord,
    metadata: {
      apiName: "wasmArtifact",
      displayName: "wasmArtifact",
      pluralDisplayName: "wasmArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEmittedPublicationEvent = defineLink({
  apiName: "emittedPublicationEvent",
  one: {
    object: objSerialPublication,
    metadata: {
      apiName: "events",
      displayName: "events",
      pluralDisplayName: "events",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicationEvent,
    metadata: {
      apiName: "serialPublication",
      displayName: "serialPublication",
      pluralDisplayName: "serialPublication",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTrackedByRegistryEntry = defineLink({
  apiName: "trackedByRegistryEntry",
  one: {
    object: objSerialPublication,
    metadata: {
      apiName: "registryEntries",
      displayName: "registryEntries",
      pluralDisplayName: "registryEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegistryEntry,
    metadata: {
      apiName: "serialPublication",
      displayName: "serialPublication",
      pluralDisplayName: "serialPublication",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "issnPhonologicalRegistryToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "issnPhonologicalRegistryGovernedRecords",
      displayName: "issnPhonologicalRegistryGovernedRecords",
      pluralDisplayName: "issnPhonologicalRegistryGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSerialPublication,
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
  apiName: "issnPhonologicalRegistryToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "issnPhonologicalRegistryDomainItems",
      displayName: "issnPhonologicalRegistryDomainItems",
      pluralDisplayName: "issnPhonologicalRegistryDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSerialPublication,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterSerialPublication = defineCreateObjectAction({
  objectType: objSerialPublication,
  apiName: "register-serial-publication",
  displayName: "Register Serial Publication",
  description: "Registers a new serial publication with ISSN validation and creates an initial registry entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    issnValue: reqStr(),
    title: reqStr(),
    publicationLanguage: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApprovePhonologicalJudgment = defineCreateObjectAction({
  objectType: objPhonologicalJudgment,
  apiName: "approve-phonological-judgment",
  displayName: "Approve Phonological Judgment",
  description: "Approves a phonological judgment, transitioning its execution mode from VALIDATE_ONLY to VALIDATE_AND_EXECUTE.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    judgmentDigest: reqStr(),
    confidenceScore: reqDbl(),
    judgmentTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLockRegistryEntry = defineCreateObjectAction({
  objectType: objRegistryEntry,
  apiName: "lock-registry-entry",
  displayName: "Lock Registry Entry",
  description: "Locks a registry entry to prevent further modifications, enforcing governance immutability.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entryStatus: reqStr(),
    governanceLevel: reqStr(),
    lastModifiedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEmitPublicationEvent = defineCreateObjectAction({
  objectType: objPublicationEvent,
  apiName: "emit-publication-event",
  displayName: "Emit Publication Event",
  description: "Emits an immutable publication event recording a lifecycle state transition.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventType: reqStr(),
    eventTimestamp: reqTs(),
    eventPayloadDigest: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyWasmProvenance = defineCreateObjectAction({
  objectType: objWasmArtifact,
  apiName: "verify-wasm-provenance",
  displayName: "Verify WASM Provenance",
  description: "Verifies the cryptographic provenance chain of a WASM artifact against its source commit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactDigest: reqStr(),
    artifactSizeBytes: reqInt(),
    buildTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
