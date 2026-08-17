// Beast-System-3-Resolution/src/resolution-engine.ts

import { ConstitutionalDecision } from "../Constitution/constitution-engine";
import { ComplianceReport } from "../SIK3/sik3-compliance";
import { AuthorityState } from "../SIK3/sik3-authority";
import { LineageProof } from "../SIK3/sik3-lineage";

export interface ResolutionAction {
  actorId: string;
  action: string;
  resolutionType: string;
  details: string;
  timestamp: string;
}

export class ResolutionEngine {
  // Resolve constitutional violations
  private resolveConstitutionViolation(decision: ConstitutionalDecision): ResolutionAction {
    return {
      actorId: decision.actorId,
      action: decision.action,
      resolutionType: "CONSTITUTIONAL_VIOLATION",
      details: "Action blocked due to constitutional rule failure",
      timestamp: new Date().toISOString(),
    };
  }

  // Resolve authority disputes
  private resolveAuthorityDispute(authority: AuthorityState): ResolutionAction {
    return {
      actorId: authority.actorId,
      action: "AUTHORITY_REVIEW",
      resolutionType: "AUTHORITY_DISPUTE",
      details: "Authority level or verification failed",
      timestamp: new Date().toISOString(),
    };
  }

  // Resolve lineage conflicts
  private resolveLineageConflict(lineage: LineageProof): ResolutionAction {
    return {
      actorId: lineage.actorId,
      action: "LINEAGE_REVIEW",
      resolutionType: "LINEAGE_CONFLICT",
      details: "Lineage chain invalid or contains structural errors",
      timestamp: new Date().toISOString(),
    };
  }

  // Resolve compliance failures
  private resolveComplianceFailure(report: ComplianceReport): ResolutionAction {
    return {
      actorId: report.actorId,
      action: "COMPLIANCE_REVIEW",
      resolutionType: "COMPLIANCE_FAILURE",
      details: "Compliance requirements not met for action type",
      timestamp: new Date().toISOString(),
    };
  }

  // Main resolution function
  public resolve(
    decision: ConstitutionalDecision,
    compliance: ComplianceReport,
    authority: AuthorityState,
    lineage: LineageProof
  ): ResolutionAction | null {
    // If constitutional decision allowed, no resolution needed
    if (decision.allowed) return null;

    // Determine which subsystem failed
    if (!authority.verified) return this.resolveAuthorityDispute(authority);
    if (!lineage.valid) return this.resolveLineageConflict(lineage);
    if (!compliance.attestationVerified || !this.actionComplianceOK(compliance, decision.action)) {
      return this.resolveComplianceFailure(compliance);
    }

    // Default: constitutional violation
    return this.resolveConstitutionViolation(decision);
  }

  // Helper: check compliance match
  private actionComplianceOK(report: ComplianceReport, action: string): boolean {
    switch (action) {
      case "CONSTITUTIONAL_ACTION":
        return report.constitutional;
      case "MUNICIPAL_ACTION":
        return report.municipal;
      case "RESOLUTION_ACTION":
        return report.resolution;
      case "LUCR_ACTION":
        return report.lucr;
      default:
        return false;
    }
  }
}

// Wiring function
export function createResolutionEngine(): ResolutionEngine {
  return new ResolutionEngine();
}
