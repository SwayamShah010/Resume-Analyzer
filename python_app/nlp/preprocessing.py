"""Text preprocessing: tokenization, stopword removal, lemmatization."""

import os
import re
import functools

_NLTK_READY = False
_SPACY_NLP = None


def _load_stopwords() -> set:
    """Load stopwords from data file."""
    path = os.path.join(os.path.dirname(__file__), "..", "data", "stopwords.txt")
    with open(path, encoding="utf-8") as f:
        return {line.strip().lower() for line in f if line.strip()}


STOPWORDS = _load_stopwords()

_WORD_RE = re.compile(r"[a-zA-Z0-9+#.\-]+")
_LEMMA_CACHE: dict[str, str] = {}


def _ensure_nltk() -> None:
    global _NLTK_READY
    if _NLTK_READY:
        return
    try:
        import nltk

        for pkg in ("punkt", "punkt_tab"):
            try:
                nltk.data.find(f"tokenizers/{pkg}")
            except LookupError:
                try:
                    nltk.download(pkg, quiet=True)
                except Exception:
                    pass
        _NLTK_READY = True
    except ImportError:
        pass


def _ensure_spacy():
    global _SPACY_NLP
    if _SPACY_NLP is not None:
        return _SPACY_NLP
    try:
        import spacy

        for model in ("en_core_web_sm", "en_core_web_md"):
            try:
                _SPACY_NLP = spacy.load(model)
                return _SPACY_NLP
            except OSError:
                continue
    except ImportError:
        pass
    return None


def tokenize(text: str) -> list[str]:
    """Tokenize text into lowercase word tokens."""
    _ensure_nltk()
    return [t.lower() for t in _WORD_RE.findall(text) if len(t) > 1]


def remove_stopwords(tokens: list[str]) -> list[str]:
    """Remove stopwords from token list."""
    return [t for t in tokens if t not in STOPWORDS]


def lemmatize_word(word: str) -> str:
    """Lemmatize a single word using spaCy if available, else simple suffix rules."""
    if word in _LEMMA_CACHE:
        return _LEMMA_CACHE[word]

    nlp = _ensure_spacy()
    if nlp is not None:
        doc = nlp(word)
        lemma = doc[0].lemma_.lower() if doc else word.lower()
    else:
        lemma = _simple_lemmatize(word.lower())

    _LEMMA_CACHE[word] = lemma
    return lemma


def _simple_lemmatize(word: str) -> str:
    """Fallback lemmatization using common suffix rules."""
    if word.endswith("ing") and len(word) > 5:
        return word[:-3]
    if word.endswith("ed") and len(word) > 4:
        return word[:-2]
    if word.endswith("s") and len(word) > 3 and not word.endswith("ss"):
        return word[:-1]
    return word


def preprocess(text: str, lemmatize: bool = False) -> list[str]:
    """Full preprocessing pipeline: tokenize → remove stopwords → optionally lemmatize."""
    tokens = remove_stopwords(tokenize(text))
    if lemmatize:
        tokens = [lemmatize_word(t) for t in tokens]
    return tokens
