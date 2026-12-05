// Generated from docker-agent v1.170.1 examples/morse.yaml by `make generate_config_types`. Do not edit.

import * as dockeragent from "@ediri/pulumi-docker-agent";

export const config = new dockeragent.AgentConfig("morse", {
    models: { morse_model: { provider: "morse", model: "deepseek/deepseek-v4.1-flash" } },
    agents: [
        {
            name: "root",
            model: "morse_model",
            description: "Assistant using Morse",
            instruction: `\
You are a helpful assistant.
`,
            toolsets: [{ type: "filesystem" }, { type: "shell" }, { type: "think" }],
        },
    ],
});

export const yaml = config.yaml;
