import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagDuplicateTopicEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    cataloguePosition: {
      displayName: 'CataloguePosition';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    isDuplicate: {
      displayName: 'IsDuplicate';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    machineName: {
      displayName: 'MachineName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    topicId: {
      displayName: 'TopicId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    topicTitle: {
      displayName: 'TopicTitle';
      multiplicity: false;
      nullable: false;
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
   * Marks a TopicEntry as duplicate when its topicId already exists in the catalogue.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly cataloguePosition?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDuplicate?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly machineName: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly topicId: ActionParam.PrimitiveType<'string'>;

    readonly topicTitle: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a TopicEntry as duplicate when its topicId already exists in the catalogue.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagDuplicateTopicEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagDuplicateTopicEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a TopicEntry as duplicate when its topicId already exists in the catalogue.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"integer">} [cataloguePosition]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDuplicate]
 * @param {ActionParam.PrimitiveType<"string">} machineName
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} topicId
 * @param {ActionParam.PrimitiveType<"string">} topicTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagDuplicateTopicEntry extends ActionDefinition<flagDuplicateTopicEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagDuplicateTopicEntry';
    description: 'Marks a TopicEntry as duplicate when its topicId already exists in the catalogue.';
    displayName: 'Flag Duplicate Topic Entry';
    modifiedEntities: {
      TopicEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: flagDuplicateTopicEntry.ParamsDefinition;
    rid: 'ri.action.flag-duplicate-topic-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-duplicate-topic-entry';

    signatures: flagDuplicateTopicEntry.Signatures;
  };
  apiName: 'flagDuplicateTopicEntry';
  type: 'action';
  unsanitizedApiName: 'flag-duplicate-topic-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagDuplicateTopicEntry: flagDuplicateTopicEntry = {
  apiName: 'flagDuplicateTopicEntry',
  type: 'action',
  unsanitizedApiName: 'flag-duplicate-topic-entry',
  osdkMetadata: $osdkMetadata,
};
