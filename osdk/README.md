<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-lawfirm — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-lawfirm-v1`
- **Display Name**: Law Firm Practice OS
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `lawfirmPracticeOsToRepositoryAnchor` -> `gov.RepositoryAnchor`, `lawfirmPracticeOsToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 7 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `Matter` (PK: `entityId`) — A legal matter representing an engagement lifecycle from intake through resolution, governed by attorney judgment at every transition.
- `Attorney` (PK: `entityId`) — A licensed attorney who must approve all governed actions; no operation proceeds without attorney judgment.
- `TrustEntry` (PK: `entityId`) — An append-only ledger entry for trust funds; disbursement requires explicit attorney approval.
- `Deadline` (PK: `entityId`) — A court or contractual deadline attached to a matter, with escalation tracking.
- `ConflictScreening` (PK: `entityId`) — A record of conflict-of-interest screening performed before matter intake.
- `Engagement` (PK: `entityId`) — The formal engagement agreement linking an attorney to a matter, including fee terms and scope.
