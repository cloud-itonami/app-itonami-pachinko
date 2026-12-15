import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MachineRecord } from './MachineRecord.js';
import type { CatalogueManifest } from './CatalogueManifest.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace TopicEntry {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'manifestId'
    | 'publishedAt'
    | 'status'
    | 'topicEntryId'
    | 'topicId'
    | 'topicTitle'
    | 'updatedAt'
    | 'validationDigest'
    | 'videoId'
    | 'youtubeVideoId';

  export interface Links {
    readonly catalogueManifest: $SingleLinkAccessor<CatalogueManifest>;
    readonly machineRecord: MachineRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ManifestId'
     */
    readonly manifestId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PublishedAt'
     */
    readonly publishedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TopicEntryId'
     */
    readonly topicEntryId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TopicId'
     */
    readonly topicId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TopicTitle'
     */
    readonly topicTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VideoId'
     */
    readonly videoId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'YoutubeVideoId'
     */
    readonly youtubeVideoId: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TopicEntry, TopicEntry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TopicEntry.Props = keyof TopicEntry.Props,
  > = $Osdk.Instance<TopicEntry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TopicEntry.Props = keyof TopicEntry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TopicEntry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TopicEntry';
  primaryKeyApiName: 'topicEntryId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TopicEntry.ObjectSet;
    props: TopicEntry.Props;
    linksType: TopicEntry.Links;
    strictProps: TopicEntry.StrictProps;
    requiredProps: 'topicEntryId';
    apiName: 'TopicEntry';
    description: 'A single row in the JSON-LD ItemList catalogue representing one video topic for the Yukkuri Pachinko channel.';
    displayName: 'Video Topic Entry';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      catalogueManifest: $ObjectMetadata.Link<CatalogueManifest, false>;
      machineRecord: $ObjectMetadata.Link<MachineRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'topicEntryId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ManifestId'
       */
      manifestId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PublishedAt'
       */
      publishedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TopicEntryId'
       */
      topicEntryId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TopicId'
       */
      topicId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TopicTitle'
       */
      topicTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VideoId'
       */
      videoId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'YoutubeVideoId'
       */
      youtubeVideoId: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.TopicEntry';
    status: 'ACTIVE';
    titleProperty: 'topicEntryId';
    type: 'object';
    visibility: undefined;
  };
}

export const TopicEntry = {
  type: 'object',
  apiName: 'TopicEntry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'topicEntryId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TopicEntry',
  },
} satisfies TopicEntry & { internalDoNotUseMetadata: { rid: string } } as TopicEntry;
