import { FileDown } from 'lucide-react';

interface PDFExportProps {
  contentId: string;
}

export default function PDFExport({ contentId }: PDFExportProps) {
  const exportPDF = async () => {
    const element = document.getElementById(contentId);
    if (!element) return;

    const html2canvas = (await import('html2canvas')).default;
    const { jsPDF } = await import('jspdf');

    const canvas = await html2canvas(element, {
      scale: 2,
      backgroundColor: '#ffffff',
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pageWidth = pdf.internal.pageSize.getWidth();
    const imgWidth = pageWidth - 20;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    pdf.addImage(imgData, 'PNG', 10, 10, imgWidth, imgHeight);
    pdf.save('creative-brief.pdf');
  };

  return (
    <button
      onClick={exportPDF}
      className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-lg bg-brand-600 text-white hover:bg-brand-700 transition-colors"
    >
      <FileDown className="w-4 h-4" />
      Export PDF
    </button>
  );
}
