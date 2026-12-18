// Generated from docker-agent v1.171.0 examples/trustedrouter.yaml by `make generate_config_types`. Do not edit.

import * as dockeragent from "@ediri/pulumi-docker-agent";

export const config = new dockeragent.AgentConfig("trustedrouter", {
    models: { trustedrouter_model: { provider: "trustedrouter", model: "trustedrouter/auto" } },
    agents: [
        {
            name: "root",
            model: "trustedrouter_model",
            description: "Assistant using TrustedRouter",
            instruction: `\
You are a helpful assistant.
`,
            toolsets: [{ type: "filesystem" }, { type: "shell" }, { type: "think" }],
        },
    ],
});

export const yaml = config.yaml;
