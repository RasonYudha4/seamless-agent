import uuid

from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from app.core.websocket_manager import ws_manager
from app.services.agent.graph import agent_graph
from app.services.agent.state import AgentState

router = APIRouter()

@router.websocket("/ws")
async def chat_websocket(websocket: WebSocket):
    client_id = str(uuid.uuid4())
    await ws_manager.connect(client_id, websocket)
    
    chat_history: list[dict] = []

    try: 
        while True: 
            data = await websocket.receive_json()
            user_input = data.get("message", "").strip()

            if not user_input:
                continue

            state: AgentState = {
                "user_input": user_input,
                "client_id": client_id,
                "intents": [],
                "retrieved_docs": [],
                "ui_commands": None,
                "ai_response": None,
                "chat_history": chat_history,
            }

            result = await agent_graph.ainvoke(state)

            chat_history.append({"role": "user", "content": user_input})
            chat_history.append({"role": "assistant", "content": result.get("ai_response", "")})

    except WebSocketDisconnect:
        ws_manager.disconnect(client_id)