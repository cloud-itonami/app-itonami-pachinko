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
    manifestId: {
      displayName: 'ManifestId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    publishedAt: {
      displayName: 'PublishedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    topicEntryId: {
      displayName: 'TopicEntryId';
      multiplicity: false;
      nullable: false;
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
    videoId: {
      displayName: 'VideoId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    youtubeVideoId: {
      displayName: 'YoutubeVideoId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Marks a TopicEntry as a duplicate by setting isDuplicate to true when its topicId matches another entry.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly manifestId?: ActionParam.PrimitiveType<'string'> | null;

    readonly publishedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly topicEntryId: ActionParam.PrimitiveType<'string'>;

    readonly topicId: ActionParam.PrimitiveType<'string'>;

    readonly topicTitle: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly videoId?: ActionParam.PrimitiveType<'string'> | null;

    readonly youtubeVideoId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a TopicEntry as a duplicate by setting isDuplicate to true when its topicId matches another entry.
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
 * Marks a TopicEntry as a duplicate by setting isDuplicate to true when its topicId matches another entry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [manifestId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [publishedAt]
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"string">} topicEntryId
 * @param {ActionParam.PrimitiveType<"string">} topicId
 * @param {ActionParam.PrimitiveType<"string">} topicTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [videoId]
 * @param {ActionParam.PrimitiveType<"string">} [youtubeVideoId]
 */
export interface flagDuplicateTopicEntry extends ActionDefinition<flagDuplicateTopicEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagDuplicateTopicEntry';
    description: 'Marks a TopicEntry as a duplicate by setting isDuplicate to true when its topicId matches another entry.';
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
