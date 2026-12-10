# Typeship: agent guide

Instructions for coding agents that call the Typeship API through this CLI (API version 1.0.0, package version 0.28.0).

Resolve an OpenAPI or GraphQL Spec and keep every selected CLI, MCP,
and SDK Target current.

Every operation outside Packages requires a bearer credential: an organization
API key from the console, or an OAuth access token carrying the operation's
read, generate, or write capability and the organization selected during
consent. OAuth grants cannot switch organizations after consent. A browser
session is not a credential for this API. The exceptions are Packages:
createPackage works anonymously with the free plan's limits, and the
access token it returns reads that one Package.

Examples use Parcel, a fictional delivery service. Replace its domains,
repository names, and resource identifiers with your own. The hosted
petstore Spec is a runnable sample.

## Before writing code
- `api.md` is the command and flag reference; `api.json` is the machine-readable contract: every operation's inputs, outputs, errors, `safety` (`read`, `write`, or `destructive`), and an example. Look up exact names there instead of guessing.
- `README.md` covers installation and setup.
- `typeship` is a single native binary with no runtime dependencies.

## Authentication
- Bearer token: set the `TYPESHIP_TOKEN` environment variable.

## Using the CLI
- `typeship <resource> <command>` calls an API operation; `typeship docs search <term> --json` finds operations and guides as structured data; `typeship docs <resource> <command>` returns JSON operation metadata. Read `api.json` for complete input and output schemas.
- Path parameters are positional; other inputs are flags. JSON goes to stdout and exit codes are 0/1/2. Errors are one JSON envelope on stderr: `{status, issues: [{category, code?, message}], next_steps, retryable, detail}`; branch on `issues[].category` (or `issues[].code`, the API's own error code when it sent one), follow `next_steps`, and retry only when `retryable` is true. Every operation classified as destructive, or marked `confirmation_required` in `api.json`, requires `--force` (or `--yes`).
- `typeship agent-guide --format json` explains the conventions; `typeship help --json` is the command surface as data; `typeship doctor` checks the setup. Read `typeship init --help` before setup: it can store credentials and update agent instructions. Choose the scope the task requires.

## Safety
- Read credentials from the environment or a secret store. Never hard-code them, print them, or put them in URLs or command arguments.
- Check an operation's `safety` and `confirmation_required` in `api.json` before calling it. Confirm with the user before running a `write` or `destructive` operation they did not ask for.
- Destructive commands, and commands marked `confirmation_required`, stop for confirmation unless `--force` (or `--yes`) is passed. Pass it only when the user asked for that change.
- Keep results small: select only the fields you need with `--fields` (CLI).

## Documentation
- The reference for this exact package: `api.md` (offline, always current with the code).
- Conceptual guides live on the docs site, and `https://typeship.dev/llms.txt` lists its pages. For questions about how the API's concepts fit together (flows, ordering, environments), search the guides with `typeship docs search <term> --json`, then read only the pages you need. Relative links in the spec resolve against `https://typeship.dev/docs`.
