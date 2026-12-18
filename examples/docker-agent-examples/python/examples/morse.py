# Generated from docker-agent v1.171.0 examples/morse.yaml by `make generate_config_types`. Do not edit.

import ediri_docker_agent as dockeragent

config = dockeragent.AgentConfig(
    "morse",
    models={
        "morse_model": {"provider": "morse", "model": "deepseek/deepseek-v4.1-flash"},
    },
    agents=[
        {
            "name": "root",
            "model": "morse_model",
            "description": "Assistant using Morse",
            "instruction": """\
You are a helpful assistant.
""",
            "toolsets": [{"type": "filesystem"}, {"type": "shell"}, {"type": "think"}],
        },
    ],
)
