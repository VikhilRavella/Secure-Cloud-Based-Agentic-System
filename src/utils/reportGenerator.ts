import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { Report, Location } from '../types';

export class ReportGenerator {
  static async generatePDFReport(
    title: string,
    location: Location,
    mapElement: HTMLElement
  ): Promise<Report> {
    try {
      // Capture screenshot of the map
      const canvas = await html2canvas(mapElement, {
        useCORS: true,
        scale: 2,
        width: mapElement.offsetWidth,
        height: mapElement.offsetHeight
      });

      // Create PDF
      const pdf = new jsPDF();
      const imgData = canvas.toDataURL('image/png');
      
      // Add title
      pdf.setFontSize(20);
      pdf.text(title, 20, 30);
      
      // Add location info
      pdf.setFontSize(12);
      pdf.text(`Location: ${location.name}`, 20, 50);
      pdf.text(`Latitude: ${location.lat.toFixed(6)}`, 20, 60);
      pdf.text(`Longitude: ${location.lng.toFixed(6)}`, 20, 70);
      pdf.text(`Generated: ${new Date().toLocaleString()}`, 20, 80);
      
      // Add map screenshot
      const imgWidth = 170;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      pdf.addImage(imgData, 'PNG', 20, 90, imgWidth, imgHeight);
      
      // Save PDF
      const fileName = `report-${Date.now()}.pdf`;
      pdf.save(fileName);

      // Create report object
      const report: Report = {
        id: Date.now(),
        title,
        location: location.name,
        coordinates: location,
        date: new Date().toISOString().split('T')[0],
        type: 'Exploration',
        status: 'Generated',
        screenshot: imgData,
        metadata: {
          zoom: 10, // This would be actual map zoom
          timestamp: new Date().toISOString(),
        }
      };

      return report;
    } catch (error) {
      console.error('Error generating report:', error);
      throw new Error('Failed to generate report');
    }
  }

  static exportReportsAsZip(reports: Report[]): void {
    // This would be implemented with a zip library like JSZip
    console.log('Exporting reports as ZIP:', reports);
  }
}