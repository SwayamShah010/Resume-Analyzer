"""Tests for the parser modules."""

import os
import pytest

from parser.text_cleaner import clean_text, normalize_whitespace, remove_punctuation
from parser.resume_parser import parse_text_resume

SAMPLE_DIR = os.path.join(os.path.dirname(__file__), "..", "data", "sample_resumes")


def test_clean_text_collapses_whitespace():
    raw = "Hello   world\n\n\n\nfoo"
    result = clean_text(raw)
    assert "   " not in result
    assert "\n\n\n" not in result


def test_normalize_whitespace():
    assert normalize_whitespace("hello   world\t\tfoo") == "hello world foo"


def test_remove_punctuation():
    result = remove_punctuation("Hello, World! C++ & Python.")
    assert "," not in result
    assert "!" not in result
    assert "C++" in result


def test_parse_text_resume():
    raw = "  Jane Doe\n\n\nEmail: jane@test.com  "
    cleaned = parse_text_resume(raw)
    assert "jane@test.com" in cleaned
    assert "\n\n\n" not in cleaned


def test_sample_resume_file_parses():
    path = os.path.join(SAMPLE_DIR, "sample_resume.txt")
    with open(path, encoding="utf-8") as f:
        text = parse_text_resume(f.read())
    assert "Jane Doe" in text
    assert "Python" in text
    assert "TensorFlow" in text
