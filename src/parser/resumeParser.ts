import * as pdfjsLib from 'pdfjs-dist';
import pdfjsWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import mammoth from 'mammoth';
import type { ParsedResume } from '@/types';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker;

export async function parseResume(file: File): Promise<ParsedResume> {
  const ext = file.name.split('.').pop()?.toLowerCase();
  let text = '';
  let fileType: ParsedResume['fileType'] = 'txt';

  if (ext === 'pdf' || file.type === 'application/pdf') {
    fileType = 'pdf';
    text = await parsePdf(file);
  } else if (ext === 'docx') {
    fileType = 'docx';
    text = await parseDocx(file);
  } else if (ext === 'txt') {
    fileType = 'txt';
    text = await file.text();
  } else {
    throw new Error(
      `Unsupported file type ".${ext}". Please upload a PDF, DOCX, or TXT file.`
    );
  }

  return {
    text,
    fileName: file.name,
    fileSize: file.size,
    fileType,
  };
}

async function parsePdf(file: File): Promise<string> {
  const buffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: buffer }).promise;
  const pages: string[] = [];

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const pageText = content.items
      .map((item) => ('str' in item ? (item as { str: string }).str : ''))
      .join(' ');
    pages.push(pageText);
  }

  return pages.join('\n').trim();
}

async function parseDocx(file: File): Promise<string> {
  const buffer = await file.arrayBuffer();
  const result = await mammoth.extractRawText({ arrayBuffer: buffer });
  return result.value.trim();
}
