import * as pdfjsLib from 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.0.269/build/pdf.mjs';

pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.0.269/build/pdf.worker.mjs';

export async function extractPdfText(file){
  const ab = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: ab, isEvalSupported:false }).promise;

  let out = '';
  for (let p=1; p<=pdf.numPages; p++){
    const page = await pdf.getPage(p);
    const content = await page.getTextContent();
    const strings = content.items.map(it => it.str);
    out += strings.join('\n') + '\n';
  }
  return out;
}
