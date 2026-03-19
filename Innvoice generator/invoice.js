async function generatePDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // Get values
    let name = document.getElementById("name").value;
    let surname = document.getElementById("surname").value;
    let date = document.getElementById("date").value;
    let mobile = document.getElementById("mobile").value;
    let address = document.getElementById("address").value;

    let productName = document.getElementById("productName").value;
    let productType = document.getElementById("productType").value;
    let quantity = document.getElementById("quantity").value;
    let price = document.getElementById("price").value;
    let sgst = document.getElementById("sgst").value;
    let cgst = document.getElementById("cgst").value;
    let total = document.getElementById("totalPrice").value;

    // Title
    doc.setFontSize(18);
    doc.text("INVOICE", 90, 20);

    // Customer Details
    doc.setFontSize(12);
    doc.text("Client Details:", 20, 90);
    doc.text(`Name: ${name} ${surname}`, 20, 40);
    doc.text(`Date: ${date}`, 20, 50);
    doc.text(`Mobile: ${mobile}`, 20, 60);
    doc.text(`Address: ${address}`, 20, 70);

    // Product Details
    doc.text("Product Details:", 20, 90);
    doc.text(`Product Name: ${productName}`, 20, 100);
    doc.text(`Product Type: ${productType}`, 20, 110);
    doc.text(`Quantity: ${quantity}`, 20, 120);
    doc.text(`Price: ₹${price}`, 20, 130);

    // GST
    doc.text(`SGST: ${sgst}%`, 20, 150);
    doc.text(`CGST: ${cgst}%`, 20, 160);

    // Total
    doc.setFontSize(14);
    doc.text(`Total Price: ₹${total}`, 20, 180);

    // Save PDF
    doc.save("invoice.pdf");
}
