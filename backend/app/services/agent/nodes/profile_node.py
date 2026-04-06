import json
from app.services.agent.state import AgentState
from app.services import ollama_client

PROFILE_PROMPT = """
You are a profile management assistant. Based on the user's request, generate the updated profile data.

Respond ONLY with a valid JSON object. No explanation. No markdown.
Allowed keys (all optional, only include what the user explicitly asks to change):
  fullName, email, department, role

Examples:
  {{"department": "Marketing", "role": "Lead Designer"}}
  {{"fullName": "Jane Doe", "email": "jane.doe@seamless.agent"}}

User request: "{user_input}"
"""

async def run(state: AgentState) -> AgentState:
    prompt = PROFILE_PROMPT.format(user_input=state["user_input"])
    raw = await ollama_client.complete(prompt)

    try:
        clean = raw.strip().removeprefix("```json").removesuffix("```").strip()
        profile_commands = json.loads(clean)
    except (json.JSONDecodeError, ValueError):
        profile_commands = {}

    # Store the result in the state under a new key
    return {"profile_commands": profile_commands}