import json
from app.services.agent.state import AgentState
from app.services import ollama_client

CLASSIFIER_PROMPT = """
You are an intent classifier. Given the user's message, identify which intents are present.

Available intents:
- "ui_change"      : user wants to change the UI appearance (theme, colors, font, layout)
- "rag"            : user wants to query or summarize an uploaded document
- "general_prompt" : general question or conversation
- "navigate"       : user wants to view a specific page, look up data, or see a table (e.g., departments, profiles)
- "update_profile" : user wants to update their profile data

Respond ONLY with a valid JSON array of intent strings. No explanation. No markdown.
Examples:
  ["ui_change"]
  ["rag"]
  ["general_prompt"]
  ["ui_change", "general_prompt"]

User message: "{user_input}"
"""

async def run(state: AgentState) -> AgentState:
    prompt = CLASSIFIER_PROMPT.format(user_input=state["user_input"])
    raw = await ollama_client.complete(prompt)

    try:
        clean = raw.strip().removeprefix("```json").removesuffix("```").strip()
        intents = json.loads(clean)
    except (json.JSONDecodeError, ValueError):
        intents = ["general_prompt"]

    print(f"🎯 CLASSIFIED INTENTS: {intents}")
    return {"intents": intents}