import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assertAssociationFact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assertedAt: {
      displayName: 'AssertedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    factPredicate: {
      displayName: 'FactPredicate';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    factValue: {
      displayName: 'FactValue';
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
      nullable: true;
      type: 'boolean';
    };
    sourceAuthority: {
      displayName: 'SourceAuthority';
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
   * Records a new Kotoba S-form association fact with source authority attribution per ADR 0001.
   */
  export interface Params {
    readonly assertedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly factPredicate: ActionParam.PrimitiveType<'string'>;

    readonly factValue: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sourceAuthority: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new Kotoba S-form association fact with source authority attribution per ADR 0001.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assertAssociationFact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assertAssociationFact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a new Kotoba S-form association fact with source authority attribution per ADR 0001.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [assertedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} factPredicate
 * @param {ActionParam.PrimitiveType<"string">} factValue
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} sourceAuthority
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assertAssociationFact extends ActionDefinition<assertAssociationFact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assertAssociationFact';
    description: 'Records a new Kotoba S-form association fact with source authority attribution per ADR 0001.';
    displayName: 'Assert Association Fact';
    modifiedEntities: {
      AssociationFact: {
        created: true;
        modified: false;
      };
    };
    parameters: assertAssociationFact.ParamsDefinition;
    rid: 'ri.action.assert-association-fact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assert-association-fact';

    signatures: assertAssociationFact.Signatures;
  };
  apiName: 'assertAssociationFact';
  type: 'action';
  unsanitizedApiName: 'assert-association-fact';
  osdkMetadata: typeof $osdkMetadata;
}

export const assertAssociationFact: assertAssociationFact = {
  apiName: 'assertAssociationFact',
  type: 'action',
  unsanitizedApiName: 'assert-association-fact',
  osdkMetadata: $osdkMetadata,
};
