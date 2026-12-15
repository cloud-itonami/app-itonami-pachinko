import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TopicEntry } from './TopicEntry.js';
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

export namespace MachineRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'machineId'
    | 'machineName'
    | 'machineType'
    | 'manufacturer'
    | 'releaseYear'
    | 'topicEntryId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly topicEntries: $SingleLinkAccessor<TopicEntry>;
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
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MachineId'
     */
    readonly machineId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'MachineName'
     */
    readonly machineName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MachineType'
     */
    readonly machineType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Manufacturer'
     */
    readonly manufacturer: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReleaseYear'
     */
    readonly releaseYear: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TopicEntryId'
     */
    readonly topicEntryId: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<MachineRecord, MachineRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MachineRecord.Props = keyof MachineRecord.Props,
  > = $Osdk.Instance<MachineRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MachineRecord.Props = keyof MachineRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MachineRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MachineRecord';
  primaryKeyApiName: 'machineId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MachineRecord.ObjectSet;
    props: MachineRecord.Props;
    linksType: MachineRecord.Links;
    strictProps: MachineRecord.StrictProps;
    requiredProps: 'machineId';
    apiName: 'MachineRecord';
    description: 'A pachinko or pachislot machine model from the source machine database used to generate topics.';
    displayName: 'Pachinko/Pachislot Machine';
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
      topicEntries: $ObjectMetadata.Link<TopicEntry, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'machineId';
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
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MachineId'
       */
      machineId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MachineName'
       */
      machineName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MachineType'
       */
      machineType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Manufacturer'
       */
      manufacturer: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReleaseYear'
       */
      releaseYear: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TopicEntryId'
       */
      topicEntryId: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.MachineRecord';
    status: 'ACTIVE';
    titleProperty: 'machineId';
    type: 'object';
    visibility: undefined;
  };
}

export const MachineRecord = {
  type: 'object',
  apiName: 'MachineRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'machineId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MachineRecord',
  },
} satisfies MachineRecord & { internalDoNotUseMetadata: { rid: string } } as MachineRecord;
