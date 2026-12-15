import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyProvenancePath {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    commitHash: {
      displayName: 'CommitHash';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    originProject: {
      displayName: 'OriginProject';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    provenanceId: {
      displayName: 'ProvenanceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recordedAt: {
      displayName: 'RecordedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sourcePath: {
      displayName: 'SourcePath';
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
   * Attempts to resolve the originProject path from this checkout and updates isVerified accordingly.
   */
  export interface Params {
    readonly commitHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly originProject: ActionParam.PrimitiveType<'string'>;

    readonly provenanceId: ActionParam.PrimitiveType<'string'>;

    readonly recordedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sourcePath: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Attempts to resolve the originProject path from this checkout and updates isVerified accordingly.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyProvenancePath.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyProvenancePath.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Attempts to resolve the originProject path from this checkout and updates isVerified accordingly.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [commitHash]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isVerified
 * @param {ActionParam.PrimitiveType<"string">} originProject
 * @param {ActionParam.PrimitiveType<"string">} provenanceId
 * @param {ActionParam.PrimitiveType<"timestamp">} [recordedAt]
 * @param {ActionParam.PrimitiveType<"string">} sourcePath
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyProvenancePath extends ActionDefinition<verifyProvenancePath.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyProvenancePath';
    description: 'Attempts to resolve the originProject path from this checkout and updates isVerified accordingly.';
    displayName: 'Verify Provenance Path';
    modifiedEntities: {
      ProvenanceRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyProvenancePath.ParamsDefinition;
    rid: 'ri.action.verify-provenance-path';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-provenance-path';

    signatures: verifyProvenancePath.Signatures;
  };
  apiName: 'verifyProvenancePath';
  type: 'action';
  unsanitizedApiName: 'verify-provenance-path';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyProvenancePath: verifyProvenancePath = {
  apiName: 'verifyProvenancePath',
  type: 'action',
  unsanitizedApiName: 'verify-provenance-path',
  osdkMetadata: $osdkMetadata,
};
