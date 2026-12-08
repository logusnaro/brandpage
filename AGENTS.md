<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- LOGUS-CENTRAL-RULES: v2026-09-02 -->
## 중앙 규칙

코드 작업 전 다음 문서를 읽고 적용한다.

- `../../AGENTS.md`, `../../harness/START.md`, `../../02_shared/development/DEV-WORKFLOW.md`
- 데이터베이스·인증·권한·마이그레이션 작업일 때만 `../../02_shared/data-platform/CURRENT-POLICY.md`

중앙 안전·검증 규칙을 따른다. 기존 변경은 보존하고 이번 작업분만 커밋한다. 병합·실서버 배포·비용·제품 방향 변경은 파운더의 명시 승인을 받는다.
