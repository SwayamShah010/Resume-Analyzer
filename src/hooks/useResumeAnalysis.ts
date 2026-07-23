import { useCallback, useState } from 'react';
import type { AnalysisResult, ParsedResume } from '@/types';
import { matchSkills } from '@/models/skillMatcher';
import { scoreResume } from '@/models/resumeScorer';
import { checkAts } from '@/models/atsScore';
import { generateSuggestions } from '@/models/suggestionEngine';
import { extractContactInfo, detectSections } from '@/parser/sectionDetector';
import { extractKeywords } from '@/nlp/keywordExtractor';
import { buildCategoryStats } from '@/utils/categoryStats';

export function useResumeAnalysis() {
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const analyze = useCallback(
    async (resume: ParsedResume, jobDescription: string) => {
      setLoading(true);
      setError(null);
      try {
        await new Promise((r) => setTimeout(r, 50));

        const contactInfo = extractContactInfo(resume.text);
        const sections = detectSections(resume.text);

        const { matched, missing, jdSkills, resumeSkills } = matchSkills(
          resume.text,
          jobDescription
        );

        const resumeScore = scoreResume({
          matchedSkills: matched,
          missingSkills: missing,
          jdSkills,
          resumeSkills,
          resumeText: resume.text,
          jobDescription,
          sections,
          contactInfo,
        });

        const atsCheck = checkAts({
          resumeText: resume.text,
          sections,
          contactInfo,
          fileType: resume.fileType,
        });

        const matchRate = jdSkills.length > 0 ? matched.length / jdSkills.length : 0;

        const suggestions = generateSuggestions({
          missingSkills: missing,
          resumeScore,
          atsCheck,
          sections,
          contactInfo,
          resumeText: resume.text,
          matchRate,
        });

        const jdKeywords = extractKeywords(jobDescription, 20);
        const resumeKeywords = extractKeywords(resume.text, 20);
        const categoryStats = buildCategoryStats(matched, jdSkills);

        const analysis: AnalysisResult = {
          resumeScore,
          atsCheck,
          foundSkills: resumeSkills,
          missingSkills: missing,
          matchedSkills: matched,
          jdKeywords,
          resumeKeywords,
          categoryStats,
          suggestions,
          matchRate,
          contactInfo,
          sections,
          wordCount: resume.text.split(/\s+/).filter(Boolean).length,
          fileName: resume.fileName,
        };

        setResult(analysis);
        return analysis;
      } catch (e) {
        const msg = e instanceof Error ? e.message : 'Failed to analyze resume';
        setError(msg);
        return null;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const reset = useCallback(() => {
    setResult(null);
    setError(null);
  }, []);

  return { result, loading, error, analyze, reset };
}
