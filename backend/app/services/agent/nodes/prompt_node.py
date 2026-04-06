from app.services.agent.state import AgentState
from app.services import ollama_client
from app.core.websocket_manager import ws_manager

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

async def run(state: AgentState) -> dict:
    prompt = _build_prompt(state)
    client_id = state["client_id"] 
    
    full_response = ""
    
    async for chunk in ollama_client.stream(prompt):
        full_response += chunk
        
        await ws_manager.send(client_id, {
            "type": "chat_chunk", 
            "content": chunk
        })
        
    return {"ai_response": full_response.strip()}