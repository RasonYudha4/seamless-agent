from app.services.agent.state import AgentState
from app.services import ollama_client

def _build_prompt(state: AgentState) -> str:
    history_block = ""
    for msg in state.get("chat_history", []):
        role = msg["role"].capitalize()
        history_block += f"{role}: {msg['content']}\n"

    return (
        f"{history_block}"
        f"User: {state['user_input']}\n"
        f"Assistant:"
    )

async def run(state: AgentState) -> AgentState:
    prompt = _build_prompt(state)
    response = await ollama_client.complete(prompt)
    return {**state, "ai_response": response.strip()}