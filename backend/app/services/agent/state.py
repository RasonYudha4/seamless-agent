from typing import TypedDict, Optional

class AgentState(TypedDict):
    user_input: str
    client_id: str

    intents: list[str]

    retrieved_docs: list[str]

    ui_commands: Optional[dict]

    ai_response: Optional[str]

    chat_history: list[dict]

    profile_commands: Optional[dict]
    navigation_commands: Optional[dict]