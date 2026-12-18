// Generated from docker-agent v1.171.0 examples/infer.yaml by `make generate_config_types`. Do not edit.

import * as dockeragent from "@ediri/pulumi-docker-agent";

export const config = new dockeragent.AgentConfig("infer", {
    models: { infer_model: { provider: "infer", model: "infer/claude-opus-5-5:low-cost" } },
    agents: [
        {
            name: "root",
            model: "infer_model",
            description: "Assistant using Infer",
            instruction: `\
You are a helpful assistant.
`,
            toolsets: [{ type: "filesystem" }, { type: "shell" }, { type: "think" }],
        },
    ],
});

export const yaml = config.yaml;
