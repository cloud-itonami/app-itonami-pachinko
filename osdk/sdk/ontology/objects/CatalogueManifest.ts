import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TopicEntry } from './TopicEntry.js';
import type { ProvenanceRecord } from './ProvenanceRecord.js';
import type { VerificationRun } from './VerificationRun.js';
import type { BlueprintRecord } from './BlueprintRecord.js';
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

export namespace CatalogueManifest {
  export type PropertyKeys =
    | 'blueprintId'
    | 'cataloguePath'
    | 'createdAt'
    | 'distinctTopicCount'
    | 'duplicateCount'
    | 'egressPermitted'
    | 'executionMode'
    | 'fileSizeBytes'
    | 'generatedAt'
    | 'governanceStatus'
    | 'manifestId'
    | 'provenanceId'
    | 'topicCount'
    | 'updatedAt'
    | 'validationDigest'
    | 'verificationRunId';

  export interface Links {
    readonly blueprintRecords: $SingleLinkAccessor<BlueprintRecord>;
    readonly provenanceRecords: $SingleLinkAccessor<ProvenanceRecord>;
    readonly topicEntries: TopicEntry.ObjectSet;
    readonly verificationRuns: $SingleLinkAccessor<VerificationRun>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BlueprintId'
     */
    readonly blueprintId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CataloguePath'
     */
    readonly cataloguePath: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DistinctTopicCount'
     */
    readonly distinctTopicCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DuplicateCount'
     */
    readonly duplicateCount: $PropType['integer'] | undefined;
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
     *   display name: 'FileSizeBytes'
     */
    readonly fileSizeBytes: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GeneratedAt'
     */
    readonly generatedAt: $PropType['timestamp'] | undefined;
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
    readonly manifestId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ProvenanceId'
     */
    readonly provenanceId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TopicCount'
     */
    readonly topicCount: $PropType['integer'] | undefined;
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
     *   display name: 'VerificationRunId'
     */
    readonly verificationRunId: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CatalogueManifest, CatalogueManifest.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CatalogueManifest.Props = keyof CatalogueManifest.Props,
  > = $Osdk.Instance<CatalogueManifest, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CatalogueManifest.Props = keyof CatalogueManifest.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CatalogueManifest extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CatalogueManifest';
  primaryKeyApiName: 'manifestId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CatalogueManifest.ObjectSet;
    props: CatalogueManifest.Props;
    linksType: CatalogueManifest.Links;
    strictProps: CatalogueManifest.StrictProps;
    requiredProps: 'manifestId';
    apiName: 'CatalogueManifest';
    description: 'Top-level metadata for the JSON-LD ItemList catalogue file, including counts and provenance.';
    displayName: 'Catalogue Manifest';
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
      blueprintRecords: $ObjectMetadata.Link<BlueprintRecord, false>;
      provenanceRecords: $ObjectMetadata.Link<ProvenanceRecord, false>;
      topicEntries: $ObjectMetadata.Link<TopicEntry, true>;
      verificationRuns: $ObjectMetadata.Link<VerificationRun, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'manifestId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BlueprintId'
       */
      blueprintId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CataloguePath'
       */
      cataloguePath: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DistinctTopicCount'
       */
      distinctTopicCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DuplicateCount'
       */
      duplicateCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'FileSizeBytes'
       */
      fileSizeBytes: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GeneratedAt'
       */
      generatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
      manifestId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProvenanceId'
       */
      provenanceId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TopicCount'
       */
      topicCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'VerificationRunId'
       */
      verificationRunId: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CatalogueManifest';
    status: 'ACTIVE';
    titleProperty: 'manifestId';
    type: 'object';
    visibility: undefined;
  };
}

export const CatalogueManifest = {
  type: 'object',
  apiName: 'CatalogueManifest',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'manifestId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CatalogueManifest',
  },
} satisfies CatalogueManifest & { internalDoNotUseMetadata: { rid: string } } as CatalogueManifest;
