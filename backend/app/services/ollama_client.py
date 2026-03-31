import httpx
from typing import AsyncGenerator
from app.core.config import settings

async def stream(prompt: str, model: str = settings.default_model) -> AsyncGenerator[str, None]:
    """Stream tokens from Ollama one chunk at a time."""
    async with httpx.AsyncClient(timeout=120) as client:
        async with client.stream(
            "POST",
            f"{settings.ollama_base_url}/api/generate",
            json={"model": model, "prompt": prompt, "stream": True},
        ) as response: 
            async for line in response.aiter_lines():
                if line:
                    import json
                    chunk = json.loads(line)
                    if token := chunk.get("response"):
                        yield token
                    if chunk.get("done"):
                        break

async def complete(prompt: str, model: str = settings.default_model) -> str: 
    """Non-streaming call - returns the full response at once."""
    async with httpx.AsyncClient(timeout=120) as client:
        response = await client.post(
            f"{settings.ollama_base_url}/api/generate",
            json={"model": model, "prompt": prompt, "stream": False},
        )
        response.raise_for_status()
        return response.json().get("response", "")