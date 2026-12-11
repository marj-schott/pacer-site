// Quick test to verify bar calculations
async function testBars() {
  const response = await fetch('./timeline-data.json');
  const data = await response.json();
  
  console.log('=== Bar Position Test ===');
  console.log('Timeline: 2017 to 2028');
  console.log('Pixels per year: 240px');
  console.log('');
  
  data.events.forEach((e, i) => {
    const start = Number(e.startDate);
    const end = Number(e.endDate);
    const left = (start - 2017) * 240;
    const width = (end - start) * 240;
    
    console.log(`${i + 1}. ${e.title}`);
    console.log(`   Dates: ${start} to ${end}`);
    console.log(`   Position: left=${left}px, width=${width}px`);
    console.log(`   Expected: bar spans from ${start} to ${end}`);
    console.log('');
  });
  
  // Highlight the Industrial Load entry
  const industrial = data.events.find(e => e.title.includes('Industrial Load'));
  if (industrial) {
    console.log('=== INDUSTRIAL LOAD FLEXIBILITY ===');
    console.log('JSON Data:', JSON.stringify(industrial, null, 2));
    const start = Number(industrial.startDate);
    const end = Number(industrial.endDate);
    console.log(`Start: ${start}, End: ${end}`);
    console.log(`Bar should be at: left=${(start-2017)*240}px, width=${(end-start)*240}px`);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', testBars);
} else {
  testBars();
}
