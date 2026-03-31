from fastapi import WebSocket
from typing import Dict


class WebSocketManager:
    def __init__(self):
        self.activate_connections: Dict[str, WebSocket] = {}

    async def connect(self, client_id: str, websocket: WebSocket):
        await websocket.accept()
        self.activate_connections[client_id] = websocket

    def disconnect(self, client_id: str): 
        self.activate_connections.pop(client_id, None)

    async def send(self, client_id: str, data: dict):
        """Send a JSON message to a specific client."""
        ws = self.activate_connections.get(client_id)
        if ws: 
            await ws.send_json(data)

    async def broadcast(self, data: dict):
        """Send a JSON message to all connected clients."""
        for ws in self.activate_connections.values():
            await ws.send_json(data)


ws_manager = WebSocketManager()