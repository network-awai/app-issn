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
  description: "Common governed interface for network-awai/app-issn under ADR-2608130100 and ADR-0093.",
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

export const objSerialPublication = defineObject({
  apiName: "SerialPublication",
  displayName: "Serial Publication",
  pluralDisplayName: "Serial Publications",
  description: "A bibliographic serial record identified by an ISSN, representing a journal, periodical, or continuing series tracked in the network-awai registry.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    issnCode: str(),
    title: str(),
    publicationYear: int(),
    isActive: bool(),
    lastVerifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhonologicalJudgment = defineObject({
  apiName: "PhonologicalJudgment",
  displayName: "Phonological Judgment",
  pluralDisplayName: "Phonological Judgments",
  description: "An AIUEOS phonological analysis result produced by the WASM judgment engine for a given text segment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    judgmentId: str(),
    inputText: str(),
    confidenceScore: dbl(),
    isApproved: bool(),
    evaluatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWasmArtifact = defineObject({
  apiName: "WasmArtifact",
  displayName: "WASM Artifact",
  pluralDisplayName: "WASM Artifacts",
  description: "A compiled WebAssembly module used by the AIUEOS judgment engine, with versioned provenance tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactId: str(),
    moduleVersion: str(),
    buildTimestamp: ts(),
    isSigned: bool(),
    byteSize: int(),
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
  description: "An immutable provenance entry linking a WASM artifact to its source inputs and build environment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    provenanceId: str(),
    sourceCommit: str(),
    buildEnvironment: str(),
    isVerified: bool(),
    recordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPublicationEvent = defineObject({
  apiName: "PublicationEvent",
  displayName: "Publication Event",
  pluralDisplayName: "Publication Events",
  description: "A discrete event in the publication lifecycle of a serial, such as issue release, correction, or retraction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventId: str(),
    eventType: str(),
    issueNumber: int(),
    isNotified: bool(),
    occurredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegistryEntry = defineObject({
  apiName: "RegistryEntry",
  displayName: "Registry Entry",
  pluralDisplayName: "Registry Entrys",
  description: "A top-level registry record in the network-awai dapp that aggregates serial publications, judgments, and artifacts under a governed namespace.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryId: str(),
    namespace: str(),
    entryCount: int(),
    isLocked: bool(),
    lastModifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSerialPublicationHasJudgment = defineLink({
  apiName: "serialPublicationHasJudgment",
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

export const linkPhonologicalJudgmentUsesWasmArtifact = defineLink({
  apiName: "phonologicalJudgmentUsesWasmArtifact",
  one: {
    object: objPhonologicalJudgment,
    metadata: {
      apiName: "wasmArtifacts",
      displayName: "wasmArtifacts",
      pluralDisplayName: "wasmArtifacts",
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

export const linkWasmArtifactHasProvenance = defineLink({
  apiName: "wasmArtifactHasProvenance",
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

export const linkSerialPublicationHasEvent = defineLink({
  apiName: "serialPublicationHasEvent",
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

export const linkRegistryEntryContainsSerial = defineLink({
  apiName: "registryEntryContainsSerial",
  one: {
    object: objRegistryEntry,
    metadata: {
      apiName: "serialPublications",
      displayName: "serialPublications",
      pluralDisplayName: "serialPublications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSerialPublication,
    metadata: {
      apiName: "registryEntry",
      displayName: "registryEntry",
      pluralDisplayName: "registryEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterSerialPublication = defineCreateObjectAction({
  objectType: objSerialPublication,
  apiName: "register-serial-publication",
  displayName: "Register Serial Publication",
  description: "Registers a new serial publication with a validated ISSN code and initial metadata into the network-awai registry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    issnCode: reqStr(),
    title: reqStr(),
    publicationYear: reqInt(),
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
  description: "Marks a phonological judgment artifact as human-approved, enabling downstream publication workflows.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    judgmentId: reqStr(),
    inputText: reqStr(),
    confidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyWasmProvenance = defineCreateObjectAction({
  objectType: objProvenanceRecord,
  apiName: "verify-wasm-provenance",
  displayName: "Verify WASM Provenance",
  description: "Cryptographically verifies the provenance chain for a WASM artifact's build record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    provenanceId: reqStr(),
    sourceCommit: reqStr(),
    buildEnvironment: reqStr(),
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
  description: "Records a new publication lifecycle event (issue, correction, retraction) against a serial publication.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventId: reqStr(),
    eventType: reqStr(),
    issueNumber: reqInt(),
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
  description: "Locks a registry entry to prevent further mutations, typically after a governance review cycle.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entryId: reqStr(),
    namespace: reqStr(),
    entryCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
