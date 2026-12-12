// Generated from docker-agent v1.171.0 examples/redact_secrets_hooks.yaml by `make generate_config_types`. Do not edit.
//
// Demonstrates wiring the redact_secrets builtin from YAML hooks
// directly, instead of through the agent-level `redact_secrets` flag
// (which is enabled by default and auto-injects the same entries).
//
// Auto-injection deduplicates identical entries (including names and
// per-hook options), so spelling these defaults out by hand is safe and is
// useful when you want to:
//
// One exception: on tool_response_transform the runtime marks both
// auto-injected redaction passes (when it brackets configured transforms) with
// an internal identity that no YAML entry can reproduce, so the final scrub
// can never be deduplicated away — not even by an explicit entry that copies
// its `name` and options. The redact_secrets entry below therefore runs in
// addition to those automatic passes (a no-op when nothing matches);
// limit_large_tool_results keeps deduplicating normally.
//
//   * scope the rewrite to a subset of tools (set `matcher:` to a
//     regex instead of `*`),
//   * stack additional rewriters in a specific order (e.g. redact
//     secrets before truncating long outputs),
//   * or inspect at a glance which leak vectors a given agent covers.
//
// All three legs of the feature share the SAME builtin name
// (`redact_secrets`); the implementation dispatches on the hook event
// so a single registered builtin handles every leg.
//
//   * tool_input_transform            → scrub tool ARGUMENTS before the tool
//                               process sees them.
//   * before_llm_call         → scrub outgoing CHAT CONTENT before the
//                               model provider sees it.
//   * tool_response_transform → scrub tool OUTPUT before it reaches
//                               event consumers, the persisted
//                               session file, post_tool_use, or the
//                               next LLM call.
//
// Detection uses the portcullis ruleset (GitHub PATs,
// AWS access keys, Stripe / Slack / GitLab tokens, JWTs, private keys,
// Docker Hub PATs, …); each detected span is replaced with the
// literal `[REDACTED]`.

import * as dockeragent from "@ediri/pulumi-docker-agent";

export const config = new dockeragent.AgentConfig("redact_secrets_hooks", {
    agents: [
        {
            name: "root",
            model: "openai/gpt-5-mini",
            description: "Same scrubbing surface as redact_secrets, wired manually",
            instruction: `\
You are a helpful assistant. If the user accidentally pastes a token,
do your best work without echoing the secret back.
`,
            toolsets: [{ type: "shell" }],
            hooks: {
                toolInputTransform: [
                    { matcher: "*", hooks: [{ type: "builtin", command: "redact_secrets" }] },
                ],
                beforeLlmCall: [{ type: "builtin", command: "redact_secrets" }],
                toolResponseTransform: [
                    {
                        matcher: "*",
                        hooks: [
                            { type: "builtin", command: "redact_secrets" },

                            // Receives the redacted response and spills only scrubbed content.
                            // Explicit here for clarity; the runtime also appends it automatically.
                            // Deduplication keeps this invocation and skips the automatic duplicate.
                            { type: "builtin", command: "limit_large_tool_results" },
                        ],
                    },
                ],
            },
        },
    ],
});

export const yaml = config.yaml;
