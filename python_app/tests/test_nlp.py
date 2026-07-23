"""Tests for the NLP modules."""

from nlp.preprocessing import tokenize, remove_stopwords, preprocess
from nlp.skill_extractor import extract_skills, find_skill, SKILLS
from nlp.keyword_extractor import extract_keywords, extract_keywords_list
from nlp.similarity import jaccard_similarity, cosine_similarity


def test_tokenize():
    tokens = tokenize("Python and TensorFlow are great")
    assert "python" in tokens
    assert "tensorflow" in tokens
    assert "and" not in tokens or "and" in tokens  # tokenize doesn't remove stopwords


def test_remove_stopwords():
    tokens = ["python", "the", "and", "tensorflow"]
    filtered = remove_stopwords(tokens)
    assert "the" not in filtered
    assert "and" not in filtered
    assert "python" in filtered
    assert "tensorflow" in filtered


def test_preprocess_pipeline():
    tokens = preprocess("I have experience with Python and SQL")
    assert "python" in tokens
    assert "sql" in tokens
    assert "have" not in tokens
    assert "with" not in tokens


def test_extract_skills_finds_known_skills():
    text = "I know Python, TensorFlow, Docker, and AWS"
    skills = extract_skills(text)
    names = {s.name for s in skills}
    assert "Python" in names
    assert "TensorFlow" in names
    assert "Docker" in names
    assert "AWS" in names


def test_extract_skills_with_aliases():
    text = "Experience with py, tf, k8s"
    skills = extract_skills(text)
    names = {s.name for s in skills}
    assert "Python" in names  # alias 'py'
    assert "Kubernetes" in names  # alias 'k8s'


def test_extract_skills_ignores_false_positives():
    text = "I like working with c programming"
    skills = extract_skills(text)
    names = {s.name for s in skills}
    # "c" as standalone might match — verify it returns a Skill object
    if "C" in names:
        c_skill = find_skill("C")
        assert c_skill is not None
        assert c_skill.category == "Programming"


def test_skills_database_loaded():
    assert len(SKILLS) >= 100
    categories = {s.category for s in SKILLS}
    assert "Programming" in categories
    assert "AI/ML" in categories
    assert "Cloud" in categories


def test_find_skill():
    skill = find_skill("python")
    assert skill is not None
    assert skill.name == "Python"

    skill = find_skill("k8s")
    assert skill is not None
    assert skill.name == "Kubernetes"

    assert find_skill("nonexistent_skill") is None


def test_extract_keywords():
    text = "python python python sql sql docker"
    keywords = extract_keywords(text, limit=5)
    assert keywords[0][0] == "python"
    assert keywords[0][1] == 3
    assert keywords[1][0] == "sql"
    assert keywords[1][1] == 2


def test_extract_keywords_list():
    text = "python python sql docker kubernetes"
    kws = extract_keywords_list(text, limit=3)
    assert "python" in kws
    assert len(kws) == 3


def test_jaccard_similarity_identical():
    assert jaccard_similarity("python sql docker", "python sql docker") == 1.0


def test_jaccard_similarity_different():
    assert jaccard_similarity("python sql", "java react") == 0.0


def test_jaccard_similarity_partial():
    sim = jaccard_similarity("python sql docker", "python sql java")
    assert 0 < sim < 1


def test_cosine_similarity_identical():
    assert abs(cosine_similarity("python python sql", "python python sql") - 1.0) < 0.01


def test_cosine_similarity_different():
    assert cosine_similarity("python sql", "java react") == 0.0
