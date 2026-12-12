// Generated from docker-agent v1.171.0 examples/uncensoredlabs.yaml by `make generate_config_types`. Do not edit.

import * as dockeragent from "@ediri/pulumi-docker-agent";

export const config = new dockeragent.AgentConfig("uncensoredlabs", {
    models: {
        uncensoredlabs_model: { provider: "uncensoredlabs", model: "deepseek-v4.1-flash-fast" },
    },
    agents: [
        {
            name: "root",
            model: "uncensoredlabs_model",
            description: "Assistant using UncensoredLabs",
            instruction: `\
You are a helpful assistant.
`,
            toolsets: [{ type: "filesystem" }, { type: "shell" }, { type: "think" }],
        },
    ],
});

export const yaml = config.yaml;
