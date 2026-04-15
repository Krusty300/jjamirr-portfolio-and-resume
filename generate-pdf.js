const puppeteer = require('puppeteer');
const path = require('path');

async function generateResumePDF() {
    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    
    // Load the HTML file
    const htmlPath = path.join(__dirname, 'resume.html');
    await page.goto(`file://${htmlPath}`, { waitUntil: 'networkidle0' });
    
    // Generate PDF
    await page.pdf({
        path: path.join(__dirname, 'assets', 'Flawstan_Dev_Studios_Portfolio_and_Resume.pdf'),
        format: 'A4',
        printBackground: true,
        margin: {
            top: '20px',
            right: '20px',
            bottom: '20px',
            left: '20px'
        }
    });
    
    await browser.close();
    console.log('PDF generated successfully: assets/Flawstan_Dev_Studios_Portfolio_and_Resume.pdf');
}

generateResumePDF().catch(console.error);
