import type {
  AtsCheck,
  AtsCheckItem,
  ContactInfo,
  ResumeSections,
} from '@/types';

interface AtsInput {
  resumeText: string;
  sections: ResumeSections;
  contactInfo: ContactInfo;
  fileType: 'pdf' | 'docx' | 'txt';
}

export function checkAts(input: AtsInput): AtsCheck {
  const checks: AtsCheckItem[] = [];

  checks.push({
    label: 'Contact Information',
    passed: input.sections.contact || (!!input.contactInfo.email && !!input.contactInfo.phone),
    detail: input.contactInfo.email && input.contactInfo.phone
      ? 'Email and phone found'
      : 'Missing email or phone',
  });

  checks.push({
    label: 'Email Address',
    passed: !!input.contactInfo.email,
    detail: input.contactInfo.email ? input.contactInfo.email : 'No email detected',
  });

  checks.push({
    label: 'Phone Number',
    passed: !!input.contactInfo.phone,
    detail: input.contactInfo.phone ? 'Present' : 'No phone detected',
  });

  checks.push({
    label: 'LinkedIn Profile',
    passed: !!input.contactInfo.linkedin,
    detail: input.contactInfo.linkedin ? input.contactInfo.linkedin : 'No LinkedIn URL found',
  });

  checks.push({
    label: 'GitHub Profile',
    passed: !!input.contactInfo.github,
    detail: input.contactInfo.github ? input.contactInfo.github : 'No GitHub URL found',
  });

  checks.push({
    label: 'Skills Section',
    passed: input.sections.skills,
    detail: input.sections.skills ? 'Dedicated skills section detected' : 'No clear skills section',
  });

  checks.push({
    label: 'Education Section',
    passed: input.sections.education,
    detail: input.sections.education ? 'Present' : 'No education section detected',
  });

  checks.push({
    label: 'Experience Section',
    passed: input.sections.experience,
    detail: input.sections.experience ? 'Present' : 'No experience section detected',
  });

  checks.push({
    label: 'Projects Section',
    passed: input.sections.projects,
    detail: input.sections.projects ? 'Present' : 'No projects section detected',
  });

  checks.push({
    label: 'Professional Summary',
    passed: input.sections.summary,
    detail: input.sections.summary ? 'Present' : 'No summary/objective section',
  });

  const penalties: string[] = [];
  const lower = input.resumeText.toLowerCase();

  if (input.fileType === 'pdf') {
    const imageHints = /figure|image|photo|graphic|\.png|\.jpg/i.test(input.resumeText);
    if (imageHints) penalties.push('Resume may contain images that ATS cannot parse');
  }

  const tableHints = /\b(table|tabular|column|row)\b/i.test(input.resumeText);
  if (tableHints) penalties.push('Tables detected — ATS may struggle to parse tabular content');

  if (input.resumeText.length < 500) {
    penalties.push('Resume text is very short — content may be embedded in images');
  }

  const specialCharRatio = (input.resumeText.match(/[^a-zA-Z0-9\s.,;:!?'"()\-/@+#]/g) ?? []).length
    / Math.max(input.resumeText.length, 1);
  if (specialCharRatio > 0.05) {
    penalties.push('High special-character density may interfere with ATS parsing');
  }

  const multiColumnHint = /\b\s{6,}\b/.test(input.resumeText) && lower.includes('|');
  if (multiColumnHint) penalties.push('Possible multi-column layout detected');

  let score = 100;
  for (const check of checks) {
    if (!check.passed) score -= 8;
  }
  for (let i = 0; i < penalties.length; i++) {
    score -= 5;
  }

  return {
    score: Math.max(0, Math.min(100, score)),
    checks,
    penalties,
  };
}
