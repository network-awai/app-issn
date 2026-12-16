import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approvePhonologicalJudgment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    judgmentDigest: {
      displayName: 'JudgmentDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    judgmentTimestamp: {
      displayName: 'JudgmentTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Approves a phonological judgment, transitioning its execution mode from VALIDATE_ONLY to VALIDATE_AND_EXECUTE.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly confidenceScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly judgmentDigest: ActionParam.PrimitiveType<'string'>;

    readonly judgmentTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approves a phonological judgment, transitioning its execution mode from VALIDATE_ONLY to VALIDATE_AND_EXECUTE.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approvePhonologicalJudgment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approvePhonologicalJudgment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Approves a phonological judgment, transitioning its execution mode from VALIDATE_ONLY to VALIDATE_AND_EXECUTE.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"double">} confidenceScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} judgmentDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} judgmentTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approvePhonologicalJudgment extends ActionDefinition<approvePhonologicalJudgment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approvePhonologicalJudgment';
    description: 'Approves a phonological judgment, transitioning its execution mode from VALIDATE_ONLY to VALIDATE_AND_EXECUTE.';
    displayName: 'Approve Phonological Judgment';
    modifiedEntities: {
      PhonologicalJudgment: {
        created: true;
        modified: false;
      };
    };
    parameters: approvePhonologicalJudgment.ParamsDefinition;
    rid: 'ri.action.approve-phonological-judgment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-phonological-judgment';

    signatures: approvePhonologicalJudgment.Signatures;
  };
  apiName: 'approvePhonologicalJudgment';
  type: 'action';
  unsanitizedApiName: 'approve-phonological-judgment';
  osdkMetadata: typeof $osdkMetadata;
}

export const approvePhonologicalJudgment: approvePhonologicalJudgment = {
  apiName: 'approvePhonologicalJudgment',
  type: 'action',
  unsanitizedApiName: 'approve-phonological-judgment',
  osdkMetadata: $osdkMetadata,
};
