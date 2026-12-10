// Typeship checks this contract against the Draft package.
const expected = {"output":"cli","version":1,"members":[["projects","create"],["projects","list"],["projects","get"],["projects","update"],["projects","delete"],["projects","generate"],["specs","list"],["specs","get"],["specs","update"],["specs","refresh"],["specRevisions","list"],["specRevisions","get"],["specRevisions.files","list"],["targets","create"],["targets","list"],["targets","get"],["targets","update"],["targets","delete"],["targets","adopt"],["deliveries","create"],["deliveries","list"],["deliveries","get"],["deliveries","update"],["deliveries","delete"],["generations","get"],["generations","list"],["generations.files","list"],["drafts","list"],["drafts","get"],["drafts","update"],["drafts","resolve"],["drafts","recover"],["drafts.files","list"],["releases","list"],["releases","get"],["releases","retry"],["files","get"],["packages","create"],["packages","get"],["packages","download"],["packages.files","list"],["organization","get"],["apiKeys","list"],["apiKeys","get"],["apiKeys","revoke"]],"clients":[],"goPackage":"main","goCommands":[{"resource":"projects","field":"Projects","command":"create","method":"Create"},{"resource":"projects","field":"Projects","command":"list","method":"List"},{"resource":"projects","field":"Projects","command":"get","method":"Get"},{"resource":"projects","field":"Projects","command":"update","method":"Update"},{"resource":"projects","field":"Projects","command":"delete","method":"Delete"},{"resource":"projects","field":"Projects","command":"generate","method":"Generate"},{"resource":"specs","field":"Specs","command":"list","method":"List"},{"resource":"specs","field":"Specs","command":"get","method":"Get"},{"resource":"specs","field":"Specs","command":"update","method":"Update"},{"resource":"specs","field":"Specs","command":"refresh","method":"Refresh"},{"resource":"spec-revisions","field":"SpecRevisions","command":"list","method":"List"},{"resource":"spec-revisions","field":"SpecRevisions","command":"get","method":"Get"},{"resource":"spec-revisions-files","field":"SpecRevisionsFiles","command":"list","method":"List"},{"resource":"targets","field":"Targets","command":"create","method":"Create"},{"resource":"targets","field":"Targets","command":"list","method":"List"},{"resource":"targets","field":"Targets","command":"get","method":"Get"},{"resource":"targets","field":"Targets","command":"update","method":"Update"},{"resource":"targets","field":"Targets","command":"delete","method":"Delete"},{"resource":"targets","field":"Targets","command":"adopt","method":"Adopt"},{"resource":"deliveries","field":"Deliveries","command":"create","method":"Create"},{"resource":"deliveries","field":"Deliveries","command":"list","method":"List"},{"resource":"deliveries","field":"Deliveries","command":"get","method":"Get"},{"resource":"deliveries","field":"Deliveries","command":"update","method":"Update"},{"resource":"deliveries","field":"Deliveries","command":"delete","method":"Delete"},{"resource":"generations","field":"Generations","command":"get","method":"Get"},{"resource":"generations","field":"Generations","command":"list","method":"List"},{"resource":"generations-files","field":"GenerationsFiles","command":"list","method":"List"},{"resource":"drafts","field":"Drafts","command":"list","method":"List"},{"resource":"drafts","field":"Drafts","command":"get","method":"Get"},{"resource":"drafts","field":"Drafts","command":"update","method":"Update"},{"resource":"drafts","field":"Drafts","command":"resolve","method":"Resolve"},{"resource":"drafts","field":"Drafts","command":"recover","method":"Recover"},{"resource":"drafts-files","field":"DraftsFiles","command":"list","method":"List"},{"resource":"releases","field":"Releases","command":"list","method":"List"},{"resource":"releases","field":"Releases","command":"get","method":"Get"},{"resource":"releases","field":"Releases","command":"retry","method":"Retry"},{"resource":"files","field":"Files","command":"get","method":"Get"},{"resource":"packages","field":"Packages","command":"create","method":"Create"},{"resource":"packages","field":"Packages","command":"get","method":"Get"},{"resource":"packages","field":"Packages","command":"download","method":"Download"},{"resource":"packages-files","field":"PackagesFiles","command":"list","method":"List"},{"resource":"organization","field":"Organization","command":"get","method":"Get"},{"resource":"api-keys","field":"APIKeys","command":"list","method":"List"},{"resource":"api-keys","field":"APIKeys","command":"get","method":"Get"},{"resource":"api-keys","field":"APIKeys","command":"revoke","method":"Revoke"}],"operations":[{"command":["projects","create"]},{"command":["projects","list"]},{"command":["projects","get"]},{"command":["projects","update"]},{"command":["projects","delete"]},{"command":["projects","generate"]},{"command":["specs","list"]},{"command":["specs","get"]},{"command":["specs","update"]},{"command":["specs","refresh"]},{"command":["spec-revisions","list"]},{"command":["spec-revisions","get"]},{"command":["spec-revisions-files","list"]},{"command":["targets","create"]},{"command":["targets","list"]},{"command":["targets","get"]},{"command":["targets","update"]},{"command":["targets","delete"]},{"command":["targets","adopt"]},{"command":["deliveries","create"]},{"command":["deliveries","list"]},{"command":["deliveries","get"]},{"command":["deliveries","update"]},{"command":["deliveries","delete"]},{"command":["generations","get"]},{"command":["generations","list"]},{"command":["generations-files","list"]},{"command":["drafts","list"]},{"command":["drafts","get"]},{"command":["drafts","update"]},{"command":["drafts","resolve"]},{"command":["drafts","recover"]},{"command":["drafts-files","list"]},{"command":["releases","list"]},{"command":["releases","get"]},{"command":["releases","retry"]},{"command":["files","get"]},{"command":["packages","create"]},{"command":["packages","get"]},{"command":["packages","download"]},{"command":["packages-files","list"]},{"command":["organization","get"]},{"command":["api-keys","list"]},{"command":["api-keys","get"]},{"command":["api-keys","revoke"]}],"executableName":"typeship","operationSpecs":[{"resource":"projects","method":"create","command":["projects","create"],"tool":"projects_create","httpMethod":"POST","path":"/projects"},{"resource":"projects","method":"list","command":["projects","list"],"tool":"projects_list","httpMethod":"GET","path":"/projects"},{"resource":"projects","method":"get","command":["projects","get"],"tool":"projects_get","httpMethod":"GET","path":"/projects/{project_id}"},{"resource":"projects","method":"update","command":["projects","update"],"tool":"projects_update","httpMethod":"PATCH","path":"/projects/{project_id}"},{"resource":"projects","method":"delete","command":["projects","delete"],"tool":"projects_delete","httpMethod":"DELETE","path":"/projects/{project_id}"},{"resource":"projects","method":"generate","command":["projects","generate"],"tool":"projects_generate","httpMethod":"POST","path":"/projects/{project_id}/generate"},{"resource":"specs","method":"list","command":["specs","list"],"tool":"specs_list","httpMethod":"GET","path":"/specs"},{"resource":"specs","method":"get","command":["specs","get"],"tool":"specs_get","httpMethod":"GET","path":"/specs/{spec_id}"},{"resource":"specs","method":"update","command":["specs","update"],"tool":"specs_update","httpMethod":"PATCH","path":"/specs/{spec_id}"},{"resource":"specs","method":"refresh","command":["specs","refresh"],"tool":"specs_refresh","httpMethod":"POST","path":"/specs/{spec_id}/refresh"},{"resource":"specRevisions","method":"list","command":["spec-revisions","list"],"tool":"spec_revisions_list","httpMethod":"GET","path":"/spec-revisions"},{"resource":"specRevisions","method":"get","command":["spec-revisions","get"],"tool":"spec_revisions_get","httpMethod":"GET","path":"/spec-revisions/{spec_revision_id}"},{"resource":"specRevisions.files","method":"list","command":["spec-revisions-files","list"],"tool":"spec_revisions_files_list","httpMethod":"GET","path":"/spec-revisions/{spec_revision_id}/files"},{"resource":"targets","method":"create","command":["targets","create"],"tool":"targets_create","httpMethod":"POST","path":"/targets"},{"resource":"targets","method":"list","command":["targets","list"],"tool":"targets_list","httpMethod":"GET","path":"/targets"},{"resource":"targets","method":"get","command":["targets","get"],"tool":"targets_get","httpMethod":"GET","path":"/targets/{target_id}"},{"resource":"targets","method":"update","command":["targets","update"],"tool":"targets_update","httpMethod":"PATCH","path":"/targets/{target_id}"},{"resource":"targets","method":"delete","command":["targets","delete"],"tool":"targets_delete","httpMethod":"DELETE","path":"/targets/{target_id}"},{"resource":"targets","method":"adopt","command":["targets","adopt"],"tool":"targets_adopt","httpMethod":"POST","path":"/targets/{target_id}/adopt"},{"resource":"deliveries","method":"create","command":["deliveries","create"],"tool":"deliveries_create","httpMethod":"POST","path":"/deliveries"},{"resource":"deliveries","method":"list","command":["deliveries","list"],"tool":"deliveries_list","httpMethod":"GET","path":"/deliveries"},{"resource":"deliveries","method":"get","command":["deliveries","get"],"tool":"deliveries_get","httpMethod":"GET","path":"/deliveries/{delivery_id}"},{"resource":"deliveries","method":"update","command":["deliveries","update"],"tool":"deliveries_update","httpMethod":"PATCH","path":"/deliveries/{delivery_id}"},{"resource":"deliveries","method":"delete","command":["deliveries","delete"],"tool":"deliveries_delete","httpMethod":"DELETE","path":"/deliveries/{delivery_id}"},{"resource":"generations","method":"get","command":["generations","get"],"tool":"generations_get","httpMethod":"GET","path":"/generations/{generation_id}"},{"resource":"generations","method":"list","command":["generations","list"],"tool":"generations_list","httpMethod":"GET","path":"/generations"},{"resource":"generations.files","method":"list","command":["generations-files","list"],"tool":"generations_files_list","httpMethod":"GET","path":"/generations/{generation_id}/files"},{"resource":"drafts","method":"list","command":["drafts","list"],"tool":"drafts_list","httpMethod":"GET","path":"/drafts"},{"resource":"drafts","method":"get","command":["drafts","get"],"tool":"drafts_get","httpMethod":"GET","path":"/drafts/{draft_id}"},{"resource":"drafts","method":"update","command":["drafts","update"],"tool":"drafts_update","httpMethod":"PATCH","path":"/drafts/{draft_id}"},{"resource":"drafts","method":"resolve","command":["drafts","resolve"],"tool":"drafts_resolve","httpMethod":"POST","path":"/drafts/{draft_id}/resolve"},{"resource":"drafts","method":"recover","command":["drafts","recover"],"tool":"drafts_recover","httpMethod":"POST","path":"/drafts/{draft_id}/recover"},{"resource":"drafts.files","method":"list","command":["drafts-files","list"],"tool":"drafts_files_list","httpMethod":"GET","path":"/drafts/{draft_id}/files"},{"resource":"releases","method":"list","command":["releases","list"],"tool":"releases_list","httpMethod":"GET","path":"/releases"},{"resource":"releases","method":"get","command":["releases","get"],"tool":"releases_get","httpMethod":"GET","path":"/releases/{release_id}"},{"resource":"releases","method":"retry","command":["releases","retry"],"tool":"releases_retry","httpMethod":"POST","path":"/releases/{release_id}/retry"},{"resource":"files","method":"get","command":["files","get"],"tool":"files_get","httpMethod":"GET","path":"/files/{file_id}"},{"resource":"packages","method":"create","command":["packages","create"],"tool":"packages_create","httpMethod":"POST","path":"/packages"},{"resource":"packages","method":"get","command":["packages","get"],"tool":"packages_get","httpMethod":"GET","path":"/packages/{package_id}"},{"resource":"packages","method":"download","command":["packages","download"],"tool":"packages_download","httpMethod":"GET","path":"/packages/{package_id}/download"},{"resource":"packages.files","method":"list","command":["packages-files","list"],"tool":"packages_files_list","httpMethod":"GET","path":"/packages/{package_id}/files"},{"resource":"organization","method":"get","command":["organization","get"],"tool":"organization_get","httpMethod":"GET","path":"/organization"},{"resource":"apiKeys","method":"list","command":["api-keys","list"],"tool":"api_keys_list","httpMethod":"GET","path":"/api-keys"},{"resource":"apiKeys","method":"get","command":["api-keys","get"],"tool":"api_keys_get","httpMethod":"GET","path":"/api-keys/{api_key_id}"},{"resource":"apiKeys","method":"revoke","command":["api-keys","revoke"],"tool":"api_keys_revoke","httpMethod":"POST","path":"/api-keys/{api_key_id}/revoke"}]};

import assert from "node:assert/strict";
import { readFileSync, writeFileSync, rmSync } from "node:fs";
import { spawn, spawnSync } from "node:child_process";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { randomBytes } from "node:crypto";

function run(command, args) {
  const result = spawnSync(command, args, { encoding: "utf8", timeout: 120000, stdio: ["ignore", "pipe", "pipe"] });
  if (result.error || result.status !== 0) throw new Error(result.error?.message || result.stdout + result.stderr);
  if (result.stdout) process.stdout.write(result.stdout);
}
if (["typescript-sdk", "mcp"].includes(expected.output)) {
  const pkg = JSON.parse(readFileSync("package.json", "utf8"));
  let entry = typeof pkg.exports === "string" ? pkg.exports : pkg.exports?.["."];
  entry = typeof entry === "string" ? entry : entry?.import || entry?.require || entry?.default;
  const exports = await import(pathToFileURL(resolve(expected.output === "typescript-sdk" ? entry || pkg.module || pkg.main : "dist/index.js")).href);
  for (const name of expected.clients) {
    assert.equal(typeof exports[name], "function", "Missing public client " + name);
    // Never sends a request: the no-op hook stands in for a credential.
    const client = new exports[name]({ baseUrl: "http://127.0.0.1:1", onRequest: () => {} });
    // A nested resource is a dotted path: client.customers.cards.list.
    for (const [resource, method] of expected.members) assert.equal(typeof resource.split(".").reduce((value, key) => value?.[key], client)?.[method], "function", "Missing generated method " + resource + "." + method);
  }
} else if (expected.output === "python-sdk") {
  const source = [
    "import functools, importlib",
    "package = importlib.import_module(" + JSON.stringify(expected.moduleName) + ")",
    "for name in " + JSON.stringify(expected.clients) + ":",
    "    client = getattr(package, name)(base_url='http://127.0.0.1:1', on_request=lambda *args: None)",
    "    for resource, method in " + JSON.stringify(expected.members) + ":",
    "        value = getattr(functools.reduce(getattr, resource.split('.'), client), method)",
    "        assert callable(value), 'Missing generated method: ' + resource + '.' + method",
  ].join("\n");
  run("python", ["-c", source]);
} else if (expected.output === "go-sdk" || expected.output === "cli") {
  const filename = "typeship_surface_" + randomBytes(8).toString("hex") + "_test.go";
  let source = "package " + expected.goPackage + "\n";
  if (expected.output === "go-sdk") {
    source += 'import "testing"\nfunc TestTypeshipGeneratedSurface(t *testing.T) {\nc, err := New(WithBaseURL("http://127.0.0.1:1"), WithoutEnvironmentCredentials()); if err != nil { t.Fatal(err) }; _ = c\n';
    source += expected.members.map(([resource, method]) => 'if c.' + resource + ' == nil { t.Fatal("Missing generated resource ' + resource + '") }; _ = c.' + resource + '.' + method).join("\n") + "\n}\n";
  } else {
    source += 'import ("testing"; "go/ast"; "go/parser"; "go/token"; "strconv")\n';
    source += "func TestTypeshipGeneratedSurface(t *testing.T) {\n";
    source += 'registered := map[string]bool{}; for _, op := range ops { registered[op.Resource + "." + op.Command + ":" + op.ResourceField + "." + op.GoMethod] = true }\n';
    source += 'file, err := parser.ParseFile(token.NewFileSet(), "exec.go", nil, 0); if err != nil { t.Fatal(err) }; dispatched := map[string]bool{}\n';
    source += 'for _, decl := range file.Decls { fn, ok := decl.(*ast.FuncDecl); if !ok || fn.Name.Name != "invoke" { continue }; ast.Inspect(fn.Body, func(n ast.Node) bool { arm, ok := n.(*ast.CaseClause); if !ok || len(arm.Body) == 0 { return true }; for _, item := range arm.List { if text, ok := item.(*ast.BasicLit); ok && text.Kind == token.STRING { key, _ := strconv.Unquote(text.Value); dispatched[key] = true } }; return true }) }\n';
    for (const op of expected.goCommands) {
      const registration = op.resource + "." + op.command + ":" + op.field + "." + op.method;
      const dispatch = op.field + "." + op.method;
      source += "if !registered[" + JSON.stringify(registration) + "] || !dispatched[" + JSON.stringify(dispatch) + "] { t.Error(" + JSON.stringify("Missing generated command " + op.resource + " " + op.command) + ") }\n";
    }
    source += "}\n";
  }
  writeFileSync(filename, source, { flag: "wx" });
  try { run("go", ["test", "-run", "^TestTypeshipGeneratedSurface$", "."]); }
  finally { rmSync(filename); }
}
if (expected.output === "mcp") {
  const { OPS } = await import(pathToFileURL(resolve("dist/ops.js")).href);
  assert.ok(Array.isArray(OPS), "Missing generated operation registry");
  const key = (op) => op.tool;
  const actual = new Map(), incoming = new Map(expected.operationSpecs.map((op) => [key(op), op]));
  for (const op of OPS) if (!actual.has(key(op))) actual.set(key(op), op);
  for (const item of expected.operations) {
    const found = actual.get(key(item));
    assert.ok(found, "Missing generated " + (item.tool || item.command.join(" ")));
    const original = incoming.get(key(item));
    for (const key of ["resource", "method", "httpMethod", "path"]) assert.equal(found[key], original[key], "Changed generated operation " + key);
  }

}
if (expected.output === "mcp") {
  const pkg = JSON.parse(readFileSync("package.json", "utf8"));
  const binaries = typeof pkg.bin === "string" ? [pkg.bin] : Object.values(pkg.bin || {});
  const entry = binaries.find((file) => /mcp\.[cm]?js$/.test(file));
  assert.ok(entry, "Missing public MCP executable");
  const meta = { "io.modelcontextprotocol/protocolVersion": "2026-07-28", "io.modelcontextprotocol/clientCapabilities": {}, "io.modelcontextprotocol/clientInfo": { name: "typeship-coverage", version: "1" } };
  const requests = [{ jsonrpc: "2.0", id: 0, method: "tools/list", params: { _meta: meta } }, ...expected.operations.map((item, index) => ({ jsonrpc: "2.0", id: index + 1, method: "tools/call", params: { name: "read_docs", arguments: { page: item.tool }, _meta: meta } }))];
  const responses = await new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [resolvePath(entry)], { stdio: ["pipe", "pipe", "pipe"] });
    const timer = setTimeout(() => { child.kill(); reject(new Error("MCP coverage timed out")); }, 30000);
    let buffer = "", stderr = "";
    const messages = new Map();
    child.stderr.on("data", (chunk) => { stderr += chunk; });
    child.stdout.on("data", (chunk) => {
      buffer += chunk;
      let end;
      while ((end = buffer.indexOf("\n")) !== -1) {
        const line = buffer.slice(0, end); buffer = buffer.slice(end + 1);
        try { const message = JSON.parse(line); messages.set(message.id, message); }
        catch { clearTimeout(timer); child.kill(); reject(new Error("Invalid MCP response")); return; }
        if (messages.size === requests.length) { clearTimeout(timer); child.kill(); resolve(messages); }
      }
    });
    child.on("error", (error) => { clearTimeout(timer); reject(error); });
    child.on("exit", () => { clearTimeout(timer); reject(new Error("MCP exited before coverage completed: " + stderr)); });
    for (const request of requests) child.stdin.write(JSON.stringify(request) + "\n");
  });
  const tools = responses.get(0)?.result?.tools;
  assert.ok(Array.isArray(tools), "Missing public tool list");
  for (let index = 0; index < expected.operations.length; index++) {
    const item = expected.operations[index];
    assert.ok(tools.some((tool) => tool.name === (expected.toolMode === "meta" ? "execute" : item.tool)), "Missing public tool " + item.tool);
    const result = responses.get(index + 1)?.result;
    assert.equal(result?.isError, false, "Missing generated tool " + item.tool);
  }
}
function resolvePath(path) { return resolve(path); }
console.log("Generated operation coverage passed.");
