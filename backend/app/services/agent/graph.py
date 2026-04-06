from langgraph.graph import StateGraph, END

from app.services.agent.nodes import intent_classifier, prompt_node, response_node, ui_node, profile_node
from app.services.agent.state import AgentState
from app.services.agent.nodes import navigation_node

def _route_intents(state: AgentState) -> list[str]:
    """Return node names to visit based on classified intents."""
    intents = state.get("intents", ["general_prompt"])
    routes = []

    if "ui_change"in intents:
        routes.append("ui_change")
    if "rag" in intents:
        routes.append("rag")
    if "general_prompt" in intents or not routes:
        routes.append("general_prompt")
    if "navigate" in intents :
        routes.append("navigate")
    if "update_profile" in intents:
        routes.append("update_profile")

    return routes

def build_graph():
    graph = StateGraph(AgentState)

    graph.add_node("classify_intent", intent_classifier.run)
    graph.add_node("ui_change", ui_node.run)
    graph.add_node("general_prompt", prompt_node.run)
    graph.add_node("update_profile", profile_node.run)
    graph.add_node("navigate", navigation_node.run)
    graph.add_node("respond", response_node.run)

    graph.set_entry_point("classify_intent")

    graph.add_conditional_edges(
        "classify_intent",
        _route_intents,
        {
            "ui_change": "ui_change",
            "update_profile": "update_profile",
            "navigate": "navigate",
            "general_prompt": "general_prompt",
        }
    )

    graph.add_edge("ui_change", "respond")
    graph.add_edge("general_prompt", "respond")
    graph.add_edge("update_profile", "respond")
    graph.add_edge("navigate", "respond")
    graph.add_edge("respond", END)

    return graph.compile()

agent_graph = build_graph()