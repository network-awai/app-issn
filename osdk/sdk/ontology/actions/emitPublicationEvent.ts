import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace emitPublicationEvent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    eventId: {
      displayName: 'EventId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    eventType: {
      displayName: 'EventType';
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
    isNotified: {
      displayName: 'IsNotified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issueNumber: {
      displayName: 'IssueNumber';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    occurredAt: {
      displayName: 'OccurredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Records a new publication lifecycle event (issue, correction, retraction) against a serial publication.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly eventId: ActionParam.PrimitiveType<'string'>;

    readonly eventType: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isNotified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issueNumber: ActionParam.PrimitiveType<'integer'>;

    readonly occurredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new publication lifecycle event (issue, correction, retraction) against a serial publication.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: emitPublicationEvent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<emitPublicationEvent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a new publication lifecycle event (issue, correction, retraction) against a serial publication.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} eventId
 * @param {ActionParam.PrimitiveType<"string">} eventType
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isNotified]
 * @param {ActionParam.PrimitiveType<"integer">} issueNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [occurredAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface emitPublicationEvent extends ActionDefinition<emitPublicationEvent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'emitPublicationEvent';
    description: 'Records a new publication lifecycle event (issue, correction, retraction) against a serial publication.';
    displayName: 'Emit Publication Event';
    modifiedEntities: {
      PublicationEvent: {
        created: true;
        modified: false;
      };
    };
    parameters: emitPublicationEvent.ParamsDefinition;
    rid: 'ri.action.emit-publication-event';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'emit-publication-event';

    signatures: emitPublicationEvent.Signatures;
  };
  apiName: 'emitPublicationEvent';
  type: 'action';
  unsanitizedApiName: 'emit-publication-event';
  osdkMetadata: typeof $osdkMetadata;
}

export const emitPublicationEvent: emitPublicationEvent = {
  apiName: 'emitPublicationEvent',
  type: 'action',
  unsanitizedApiName: 'emit-publication-event',
  osdkMetadata: $osdkMetadata,
};
