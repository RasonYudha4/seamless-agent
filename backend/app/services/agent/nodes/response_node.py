from app.services.agent.state import AgentState
from app.core.websocket_manager import ws_manager

async def run(state: AgentState) -> AgentState:
    client_id = state["client_id"]

    # if ai_response := state.get("ai_response"):
    #     await ws_manager.send(client_id, {
    #         "type": "chat_message",
    #         "content": ai_response,
    #     })

    if ui_commands := state.get("ui_commands"):
        await ws_manager.send(client_id, {
            "type": "ui_change",
            "payload": ui_commands,
        })

    if profile_commands := state.get("profile_commands"):
        await ws_manager.send(client_id, {
            "type": "update_profile",
            "payload": profile_commands,
        })

    if nav_commands := state.get("navigation_commands"):
        await ws_manager.send(client_id, {
            "type": "navigate", 
            "payload": nav_commands
        })

    return {
        "ai_response": None,
        "ui_commands": None,
        "profile_commands": None,
        "navigation_commands": None
    }