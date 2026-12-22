# Changelog

## 0.2.5 — 2026-12-22

### Changed

- The package page on npm carries the current README: the MCP stdio bridge configuration, the official
  MCP Registry entry and the track links. The page had still shown the README of 0.2.4.
- The implementation version promised in both READMEs and in the citation metadata follows the
  released version; it had stayed at 0.2.2 and 0.2.0 while 0.2.4 was shipped.
- This file lists 0.2.2, 0.2.3 and 0.2.4, which were released without an entry.

## 0.2.4 — 2026-12-15

### Added

- Published to the official MCP Registry as io.github.Balanov/latch.

## 0.2.3 — 2026-12-15

### Added

- Prepared the MCP registry publication: the server manifest and the MCP name.

### Changed

- The README points at the matching balanov.pro page, names the shipped implementation version and
  carries the star path; the Russian README is aligned with the shipped version.

## 0.2.2 — 2026-12-03

### Changed

- The CLI reports the package version, and CI fails the build when the CLI version and the package
  version drift apart.
- The README carries the npm badge and the install command, and states the problem and the concrete
  features at the top.
- The release workflow publishes to npm with the repository token, checks the tag against
  package.json, installs instead of `ci` because the repository has no root lockfile, and publishes
  on Node 24.

### Fixed

- The browser check writes its report before cleanup, keeps cleanup failures non-fatal, and runs under
  dbus-run-session with the Chrome sandbox disabled.

## 0.2.1 - 2026-11-15

### Fixed

- A card whose capability input schema declares a type other than object is refused with `invalid_card` and HTTP 422, naming the capability and the declared type. An omitted type and a union that contains object stay valid.

## 0.2.0 — 2026-11-04

- Optional caller-scoped authentication and storage adapters; in-memory remains the default.
- Atomic single-writer JSON store with restart recovery, lock protection, and fail-closed corruption handling.
- Caller-isolated offers, tasks, pending commits, and idempotency keys.
- Streaming response limits, structured timeouts, and explicit cross-origin header policy.
- 29 protocol/security/restart/concurrency tests, including 50 identical in-flight commits.
- Independent PHP 8.2 provider with `flock()`-protected idempotency and live browser client.
- Four rotated local benchmark rounds against the official MCP SDK per-request stateless pattern.

## 0.1.0 — 2026-11-04

Initial experimental release.

- LATCH 0.1 discovery card and JSON/HTTPS envelope.
- `ask`, `quote`, `commit`, `status`, and `cancel` operations.
- Canonical offer digests, approval binding, expiry checks, and idempotent commit handling.
- Zero-runtime-dependency Node.js reference client/server and CLI.
- Simulated 3D-print provider and actual six-step local wire trace.
- Optional MCP stdio bridge and review-only provider invite.
- Provider scaffold with overwrite protection.
- End-to-end, security-invariant, concurrency, CLI, and MCP tests.
- Reproducible local benchmark reports with raw samples.
- Bilingual static project page, MIT license, and citation metadata.

This is an implementation-first draft, not a production authentication or durable-storage system. See `SPEC.md` and `SECURITY.md`.
