# AIS integrated operations — development only
Baseline ce47ada912bc67691eccb48f6d0090ef98c9021f. Existing public Exam Builder and recap remain unchanged. Private aac-iams is authoritative for privileged services.
AIS-001: deployed moodle-tarik v15 source references nine read-only webservice functions; token capability and write operations not live verified.
AIS-002–004: pure draft event and roster validation; no remote course, account or grouping creation yet.
AIS-005: reuse exam-builder/index.html, no duplicate generator; actual package restore pending.
AIS-006: synthetic orphan/missing quiz grade checks, no deletion.
AIS-007: sequential warning intent only; no live command or success claim; authenticated event-scoped backend and acknowledgement required.
AIS-008: reuse rekap/index.html; live score adapter pending.
AIS-009: run node ais/test-core.mjs; live E2E pending.
AIS-010: NOT RELEASE CANDIDATE until sandbox restore, authorization, session actions, reconciliation and rollback are verified.
Supabase existing projects, participants, assessment_sessions, participant_sessions, project_members and assessment_results are reuse candidates. No production schema or Edge Function change. No real participant data, credentials or operational questions in this public repo.
