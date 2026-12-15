import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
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

export namespace VerificationRun {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'exitCode'
    | 'governanceStatus'
    | 'isClean'
    | 'ranAt'
    | 'scriptPath'
    | 'updatedAt'
    | 'validationDigest'
    | 'verificationRunId'
    | 'violationCount';

  export interface Links {
    readonly catalogueManifest: CatalogueManifest.ObjectSet;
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
     *   display name: 'ExitCode'
     */
    readonly exitCode: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsClean'
     */
    readonly isClean: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RanAt'
     */
    readonly ranAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScriptPath'
     */
    readonly scriptPath: $PropType['string'] | undefined;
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
    readonly verificationRunId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ViolationCount'
     */
    readonly violationCount: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<VerificationRun, VerificationRun.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VerificationRun.Props = keyof VerificationRun.Props,
  > = $Osdk.Instance<VerificationRun, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VerificationRun.Props = keyof VerificationRun.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface VerificationRun extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'VerificationRun';
  primaryKeyApiName: 'verificationRunId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: VerificationRun.ObjectSet;
    props: VerificationRun.Props;
    linksType: VerificationRun.Links;
    strictProps: VerificationRun.StrictProps;
    requiredProps: 'verificationRunId';
    apiName: 'VerificationRun';
    description: 'A single execution of the verify-catalog.kotoba script against the catalogue, recording pass/fail state.';
    displayName: 'Catalogue Verification Run';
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
      catalogueManifest: $ObjectMetadata.Link<CatalogueManifest, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'verificationRunId';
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
       *   display name: 'ExitCode'
       */
      exitCode: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsClean'
       */
      isClean: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RanAt'
       */
      ranAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScriptPath'
       */
      scriptPath: $PropertyDef<'string', 'nullable', 'single'>;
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
      verificationRunId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ViolationCount'
       */
      violationCount: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.VerificationRun';
    status: 'ACTIVE';
    titleProperty: 'verificationRunId';
    type: 'object';
    visibility: undefined;
  };
}

export const VerificationRun = {
  type: 'object',
  apiName: 'VerificationRun',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'verificationRunId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.VerificationRun',
  },
} satisfies VerificationRun & { internalDoNotUseMetadata: { rid: string } } as VerificationRun;
