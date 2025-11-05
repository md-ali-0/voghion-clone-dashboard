import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export interface InvoiceItem {
  description: string;
  quantity: number;
  price: number;
}

export interface InvoiceData {
  id: string;
  invoiceNo: string;
  date: string;
  client: {
    name: string;
    email: string;
  };
  items: InvoiceItem[];
  subTotal: number;
  tax: number;
  netTotal: number;
}

export class InvoiceGenerator {
  static async generatePDF(invoiceData: InvoiceData): Promise<Blob> {
    try {
      // Create a temporary container for rendering
      const container = document.createElement("div");
      container.style.position = "absolute";
      container.style.left = "-9999px";
      container.style.top = "0";
      container.style.width = "210mm";
      container.style.backgroundColor = "white";
      document.body.appendChild(container);

      // Render invoice HTML
      container.innerHTML = this.generateHTML(invoiceData);

      return new Promise((resolve, reject) => {
        setTimeout(async () => {
          try {
            const canvas = await html2canvas(container, {
              scale: 2,
              useCORS: true,
              backgroundColor: "#ffffff",
              width: 794, // A4 width in px (96 DPI)
              height: 1123, // A4 height in px (96 DPI)
            });

            const imgData = canvas.toDataURL("image/png");
            const pdf = new jsPDF("p", "mm", "a4");

            const imgWidth = 210; // A4 width in mm
            const imgHeight = (canvas.height * imgWidth) / canvas.width;

            pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);

            const pdfBlob = pdf.output("blob");

            // Cleanup
            document.body.removeChild(container);

            resolve(pdfBlob);
          } catch (error) {
            document.body.removeChild(container);
            reject(error);
          }
        }, 500); // small delay to ensure rendering
      });
    } catch (error) {
      console.error("Error generating invoice PDF:", error);
      throw new Error("Failed to generate PDF");
    }
  }

  static async generateWord(invoiceData: InvoiceData): Promise<Blob> {
    const htmlContent = this.generateHTML(invoiceData);
    return new Blob([htmlContent], { type: "application/msword" });
  }

  private static generateHTML(invoiceData: InvoiceData): string {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Invoice-${invoiceData.invoiceNo}</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 0; padding: 20px; }
          .header { background: #2563eb; color: white; padding: 20px; margin-bottom: 20px; }
          .section { margin-bottom: 20px; }
          table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
          th, td { border: 1px solid #e5e7eb; padding: 8px; text-align: left; }
          th { background: #f3f4f6; }
          .totals { text-align: right; font-weight: bold; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>Invoice #${invoiceData.invoiceNo}</h1>
          <p>Date: ${invoiceData.date}</p>
          <p>Client: ${invoiceData.client.name} | ${
            invoiceData.client.email
          }</p>
        </div>

        <div class="section">
          <h2>Invoice Items</h2>
          <table>
            <thead>
              <tr>
                <th>Description</th>
                <th>Qty</th>
                <th>Price</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              ${invoiceData.items
                .map(
                  (item) => `
                <tr>
                  <td>${item.description}</td>
                  <td>${item.quantity}</td>
                  <td>${item.price.toFixed(2)}</td>
                  <td>${(item.quantity * item.price).toFixed(2)}</td>
                </tr>
              `,
                )
                .join("")}
            </tbody>
          </table>
        </div>

        <div class="section totals">
          <p>Subtotal: ${invoiceData.subTotal.toFixed(2)}</p>
          <p>Tax: ${invoiceData.tax.toFixed(2)}</p>
          <p>Net Total: ${invoiceData.netTotal.toFixed(2)}</p>
        </div>
      </body>
      </html>
    `;
  }
}
