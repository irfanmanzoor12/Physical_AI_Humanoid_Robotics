import re
from openai import OpenAI


def translate_to_urdu(text: str, openai_client: OpenAI, model: str = "gpt-4o-mini") -> str:
    """
    Translate English text to Urdu while preserving technical terms.

    Technical terms are kept in English and shown in parentheses after Urdu translation.
    Example: "سینسر (sensor)"
    """

    # Extract common technical terms that should be preserved
    technical_terms = extract_technical_terms(text)

    translation_prompt = f"""Translate the following text from English to Urdu.

IMPORTANT RULES:
1. Translate naturally into Urdu script (اردو)
2. For technical terms (like "sensor", "actuator", "neural network", etc.), use this format:
   - Write the Urdu translation followed by the English term in parentheses
   - Example: "سینسر (sensor)", "محرک (actuator)"
3. Keep mathematical symbols, numbers, and source citations unchanged
4. Maintain the structure and meaning precisely

Text to translate:
{text}

Urdu translation:"""

    response = openai_client.chat.completions.create(
        model=model,
        messages=[
            {
                "role": "system",
                "content": "You are an expert translator specializing in technical content translation from English to Urdu. You preserve technical accuracy while making content accessible."
            },
            {
                "role": "user",
                "content": translation_prompt
            }
        ],
        temperature=0.3,
        max_tokens=1000
    )

    translated_text = response.choices[0].message.content
    return translated_text


def extract_technical_terms(text: str) -> list[str]:
    """
    Extract potential technical terms from text.
    This is a simple heuristic - looks for capitalized words and common tech terms.
    """
    # Common technical terms in robotics/AI domain
    common_terms = {
        "sensor", "actuator", "robot", "neural network", "AI", "ML",
        "controller", "feedback", "kinematics", "dynamics", "algorithm",
        "embedding", "transformer", "attention", "gradient", "loss",
        "optimization", "reinforcement learning", "supervised learning"
    }

    # Find words that might be technical terms
    words = re.findall(r'\b[A-Z][a-z]+(?:\s+[A-Z][a-z]+)*\b', text)
    words_lower = [w.lower() for w in re.findall(r'\b\w+\b', text)]

    technical = common_terms.intersection(set(words_lower))
    technical.update(words)

    return list(technical)
