import json
from app.services.agent.state import AgentState
from app.services import ollama_client

NAVIGATE_PROMPT = """
You are a routing assistant. Based on the user's request, determine which page they want to see and if they are looking for specific data.

Allowed targets: "profile", "department", "chat"

Respond ONLY with a valid JSON object using these keys:
- "target": The name of the page (required).
- "focus": The specific item to search for or highlight (optional, omit if not requested).

Examples:
  User: "Show me the engineering department" -> {{"target": "department", "focus": "Engineering"}}
  User: "Take me to my profile" -> {{"target": "profile"}}

User request: "{user_input}"
"""

async def run(state: AgentState) -> dict:
    prompt = NAVIGATE_PROMPT.format(user_input=state["user_input"])
    raw = await ollama_client.complete(prompt)

    try:
        clean = raw.strip().removeprefix("```json").removesuffix("```").strip()
        commands = json.loads(clean)
    except Exception:
        commands = {}

    print(f"🧭 NAVIGATE: {commands}")
    return {"navigation_commands": commands}