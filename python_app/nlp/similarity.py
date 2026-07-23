"""Text similarity utilities using set-based and cosine methods."""

import math
from collections import Counter

from nlp.preprocessing import tokenize, remove_stopwords


def jaccard_similarity(text_a: str, text_b: str) -> float:
    """Compute Jaccard similarity between two texts."""
    set_a = set(remove_stopwords(tokenize(text_a)))
    set_b = set(remove_stopwords(tokenize(text_b)))

    if not set_a or not set_b:
        return 0.0

    intersection = set_a & set_b
    union = set_a | set_b
    return len(intersection) / len(union)


def cosine_similarity(text_a: str, text_b: str) -> float:
    """Compute cosine similarity using term frequency vectors."""
    tokens_a = remove_stopwords(tokenize(text_a))
    tokens_b = remove_stopwords(tokenize(text_b))

    if not tokens_a or not tokens_b:
        return 0.0

    vec_a = Counter(tokens_a)
    vec_b = Counter(tokens_b)

    common = set(vec_a) & set(vec_b)
    dot = sum(vec_a[t] * vec_b[t] for t in common)

    mag_a = math.sqrt(sum(v * v for v in vec_a.values()))
    mag_b = math.sqrt(sum(v * v for v in vec_b.values()))

    if mag_a == 0 or mag_b == 0:
        return 0.0

    return dot / (mag_a * mag_b)


def phrase_overlap(jd_text: str, resume_text: str) -> float:
    """Compute phrase overlap between JD and resume."""
    return jaccard_similarity(jd_text, resume_text)
