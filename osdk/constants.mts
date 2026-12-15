export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-6120-usa-ctia" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-61-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.ctiawirelessrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc6120UsaCt" as const;
export const ONTOLOGY_DISPLAY_NAME = "CTIA Wireless Telecommunications Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for CTIA (The Wireless Association) industry self-regulatory rules, association facts, and compliance governance aligned to ISIC 6120." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/ctia-wireless-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RegulatoryRule": "entityId",
  "AssociationFact": "entityId",
  "ComplianceObligation": "entityId",
  "MemberEntity": "entityId",
  "AuditLedgerEntry": "entityId",
  "GovernancePolicy": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "publish-regulatory-rule": {
    "objectType": "RegulatoryRule",
    "primaryKey": "entityId"
  },
  "assert-association-fact": {
    "objectType": "AssociationFact",
    "primaryKey": "entityId"
  },
  "derive-compliance-obligation": {
    "objectType": "ComplianceObligation",
    "primaryKey": "entityId"
  },
  "register-member-entity": {
    "objectType": "MemberEntity",
    "primaryKey": "entityId"
  },
  "seal-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "activate-governance-policy": {
    "objectType": "GovernancePolicy",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
