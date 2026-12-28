export default async function readDocument(file) {
  const name = file.name.toLowerCase();
  if (name.endsWith(".txt")) return file.text();
  const arrayBuffer = await file.arrayBuffer();
  if (name.endsWith(".docx")) {
    const module = await import("mammoth");
    const mammoth = module.default || module;
    return (await mammoth.extractRawText({ arrayBuffer })).value;
  }
  if (name.endsWith(".pdf")) {
    const pdfjs = await import("pdfjs-dist");
    const worker = await import("pdfjs-dist/build/pdf.worker.min.mjs?url");
    pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
    const pdf = await pdfjs.getDocument({ data: arrayBuffer }).promise;
    let text = "";
    for (let n = 1; n <= Math.min(pdf.numPages, 5); n++) {
      const content = await (await pdf.getPage(n)).getTextContent();
      text += content.items.map((item) => item.str).join(" ") + " ";
    }
    return text;
  }
  throw new Error("Unsupported file type");
}
