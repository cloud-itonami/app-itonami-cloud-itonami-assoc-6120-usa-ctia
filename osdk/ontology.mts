import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objRegulatoryRule = defineObject({
  apiName: "RegulatoryRule",
  displayName: "Regulatory Rule",
  pluralDisplayName: "Regulatory Rules",
  description: "A self-regulatory rule published by CTIA governing wireless telecommunications activities under ISIC 6120.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleCode: str(),
    ruleTitle: str(),
    ruleBody: str(),
    effectiveDate: ts(),
    revisionCount: int(),
    isEnforceable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAssociationFact = defineObject({
  apiName: "AssociationFact",
  displayName: "Association Fact",
  pluralDisplayName: "Association Facts",
  description: "A factual assertion about CTIA membership, governance, or industry standing, encoded via Kotoba S-form.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    factPredicate: str(),
    factValue: str(),
    sourceAuthority: str(),
    assertedAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceObligation = defineObject({
  apiName: "ComplianceObligation",
  displayName: "Compliance Obligation",
  pluralDisplayName: "Compliance Obligations",
  description: "An obligation derived from one or more regulatory rules that a member entity must satisfy.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    obligationCode: str(),
    obligationDescription: str(),
    deadline: ts(),
    complianceScore: dbl(),
    isFulfilled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMemberEntity = defineObject({
  apiName: "MemberEntity",
  displayName: "Member Entity",
  pluralDisplayName: "Member Entitys",
  description: "A wireless telecommunications entity that is a member of CTIA.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    memberTier: str(),
    joinedAt: ts(),
    annualRevenueUsd: dbl(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable entry in the audit ledger recording state transitions and governance actions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionRef: str(),
    actorId: str(),
    occurredAt: ts(),
    entryHash: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernancePolicy = defineObject({
  apiName: "GovernancePolicy",
  displayName: "Governance Policy",
  pluralDisplayName: "Governance Policys",
  description: "A policy governing how the association-compliance-governor operates within the CTIA framework.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyCode: str(),
    policyDescription: str(),
    enforcementLevel: str(),
    reviewIntervalDays: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRuleObligation = defineLink({
  apiName: "ruleObligation",
  one: {
    object: objRegulatoryRule,
    metadata: {
      apiName: "obligations",
      displayName: "obligations",
      pluralDisplayName: "obligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "sourceRule",
      displayName: "sourceRule",
      pluralDisplayName: "sourceRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMemberObligation = defineLink({
  apiName: "memberObligation",
  one: {
    object: objMemberEntity,
    metadata: {
      apiName: "obligations",
      displayName: "obligations",
      pluralDisplayName: "obligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "memberEntity",
      displayName: "memberEntity",
      pluralDisplayName: "memberEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFactRule = defineLink({
  apiName: "factRule",
  one: {
    object: objAssociationFact,
    metadata: {
      apiName: "referencedRules",
      displayName: "referencedRules",
      pluralDisplayName: "referencedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryRule,
    metadata: {
      apiName: "supportingFact",
      displayName: "supportingFact",
      pluralDisplayName: "supportingFact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPolicyGovernance = defineLink({
  apiName: "policyGovernance",
  one: {
    object: objGovernancePolicy,
    metadata: {
      apiName: "governedRules",
      displayName: "governedRules",
      pluralDisplayName: "governedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryRule,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEntryAudit = defineLink({
  apiName: "entryAudit",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "auditedEntities",
      displayName: "auditedEntities",
      pluralDisplayName: "auditedEntities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMemberEntity,
    metadata: {
      apiName: "auditEntry",
      displayName: "auditEntry",
      pluralDisplayName: "auditEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPublishRegulatoryRule = defineCreateObjectAction({
  objectType: objRegulatoryRule,
  apiName: "publish-regulatory-rule",
  displayName: "Publish Regulatory Rule",
  description: "Publishes a new CTIA self-regulatory rule into the catalog and creates an audit ledger entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleCode: reqStr(),
    ruleTitle: reqStr(),
    ruleBody: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssertAssociationFact = defineCreateObjectAction({
  objectType: objAssociationFact,
  apiName: "assert-association-fact",
  displayName: "Assert Association Fact",
  description: "Records a new Kotoba S-form association fact with source authority attribution per ADR 0001.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    factPredicate: reqStr(),
    factValue: reqStr(),
    sourceAuthority: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeriveComplianceObligation = defineCreateObjectAction({
  objectType: objComplianceObligation,
  apiName: "derive-compliance-obligation",
  displayName: "Derive Compliance Obligation",
  description: "Derives a compliance obligation from an existing regulatory rule and links it to a member entity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    obligationCode: reqStr(),
    obligationDescription: reqStr(),
    deadline: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterMemberEntity = defineCreateObjectAction({
  objectType: objMemberEntity,
  apiName: "register-member-entity",
  displayName: "Register Member Entity",
  description: "Registers a new wireless telecommunications entity as a CTIA member.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    memberTier: reqStr(),
    joinedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "seal-audit-ledger-entry",
  displayName: "Seal Audit Ledger Entry",
  description: "Seals an audit ledger entry making it immutable and computing its cryptographic hash.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionRef: reqStr(),
    actorId: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateGovernancePolicy = defineCreateObjectAction({
  objectType: objGovernancePolicy,
  apiName: "activate-governance-policy",
  displayName: "Activate Governance Policy",
  description: "Activates a governance policy under the association-compliance-governor and links it to governed rules.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyCode: reqStr(),
    policyDescription: reqStr(),
    enforcementLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
