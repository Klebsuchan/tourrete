const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// 1. Remove the bonus section completely
const bonusStart = content.indexOf('{/* Bônus */}');
if (bonusStart > -1) {
  const bonusEndStr = '</motion.section>';
  const bonusEnd = content.indexOf(bonusEndStr, bonusStart) + bonusEndStr.length;
  content = content.slice(0, bonusStart) + content.slice(bonusEnd);
}

// 2. Change all "29,90" and "23,90" to "15,00"
content = content.replace(/29,90/g, '15,00');
content = content.replace(/23,90/g, '15,00');

// 3. Update top CTA button (line 484-486 roughly)
content = content.replace(
  /<button className="bg-\[\#7955E6\].*?>[\s\S]*?BAIXAR AGORA - OFERTA EXCLUSIVA[\s\S]*?<\/button>/,
  '<a href="https://pay.kiwify.com.br/IIJ0CSl" target="_blank" rel="noopener noreferrer" className="bg-[#7955E6] hover:bg-[#6A4CD1] transform hover:scale-105 transition-all duration-300 text-white rounded-full py-4 px-8 font-bold text-lg shadow-lg w-fit text-center shimmer-btn block">\n                BAIXAR AGORA - OFERTA EXCLUSIVA\n              </a>'
);

// 4. Update the bottom CTA button (near Apenas R$ 15,00)
content = content.replace(
  /<button className="bg-\[\#7955E6\].*?>[\s\S]*?BAIXAR AGORA - OFERTA EXCLUSIVA[\s\S]*?<\/button>/, // the second occurrence
  '<a href="https://pay.kiwify.com.br/IIJ0CSl" target="_blank" rel="noopener noreferrer" className="bg-[#7955E6] hover:bg-[#6A4CD1] transform hover:scale-105 transition-all duration-300 text-white rounded-full py-4 px-8 font-bold text-lg shadow-lg mb-4 w-full md:w-auto text-center shimmer-btn inline-block">\n                BAIXAR AGORA - OFERTA EXCLUSIVA\n              </a>'
);

// 5. Update the modal exit intent CTA
content = content.replace(
  /<button[\s\S]*?GARANTIR MEU DESCONTO AGORA[\s\S]*?<\/button>/,
  '<a href="https://pay.kiwify.com.br/IIJ0CSl" target="_blank" rel="noopener noreferrer" onClick={() => setShowExitModal(false)} className="bg-[#7955E6] hover:bg-[#6A4CD1] transform hover:scale-105 transition-all duration-300 text-white rounded-full py-4 px-8 font-bold text-lg shadow-lg w-full mb-4 text-center shimmer-btn block">\n                  GARANTIR MEU ACESSO AGORA\n                </a>'
);

// 6. Update quiz CTA button
content = content.replace(
  /<button\s*onClick=\{\(\) => document\.getElementById\('garantir'\)\?\.scrollIntoView\(\{ behavior: 'smooth' \}\)\}[\s\S]*?>[\s\S]*?Garantir o Guia Agora[\s\S]*?<\/button>/,
  '<a href="https://pay.kiwify.com.br/IIJ0CSl" target="_blank" rel="noopener noreferrer" className="inline-block px-6 py-3 bg-[#7955E6] hover:bg-[#6A4CD1] transform hover:scale-105 transition-all duration-300 rounded-full font-bold text-white shadow-md shimmer-btn">\n              Garantir o Guia Agora\n            </a>'
);

// 7. Fix FAQ about bonuses
content = content.replace(
  /e todos os bônus\./g,
  '.'
);

// 8. Fix testimonial mentioning bonus
content = content.replace(
  /O bônus do 'Manual Rápido Escolar' que veio com este e-book salvou nosso ano letivo\./g,
  'As dicas que vieram com este e-book salvaram nosso ano letivo.'
);


// Rewrite
fs.writeFileSync('src/App.tsx', content);
console.log("Updated correctly.");
