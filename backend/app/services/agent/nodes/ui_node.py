import json
from app.services.agent.state import AgentState
from app.services import ollama_client

UI_PROMPT = """
You are a UI theming assistant. Based on the user's request, generate CSS-compatible UI changes.

Respond ONLY with a valid JSON object. No explanation. No markdown.
Allowed keys (all optional, only include what's relevant):
  backgroundColor, color, fontSize, fontFamily, borderRadius, padding, layout

Examples:
  {{"backgroundColor": "#1a1a2e", "color": "#eee", "fontSize": "16px"}}
  {{"fontFamily": "monospace", "borderRadius": "12px"}}

User request: "{user_input}"
"""

async def run(state: AgentState) -> AgentState:
    prompt = UI_PROMPT.format(user_input=state["user_input"])
    raw = await ollama_client.complete(prompt)

    try:
        clean = raw.strip().removeprefix("```json").removesuffix("```").strip()
        ui_commands = json.loads(clean)
    except (json.JSONDecodeError, ValueError):
        ui_commands = {}

    return {**state, "ui_commands": ui_commands}