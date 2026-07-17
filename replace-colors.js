const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'src/components');

function replaceColors(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');

  // Replace colors
  content = content.replace(/#ff2a2a/g, '#74070E'); // Blood Red
  content = content.replace(/#0a0a0a/g, '#310E10'); // Black Bean
  content = content.replace(/#111111/g, '#22080a'); // Darker Black Bean
  
  // Replace text colors
  content = content.replace(/text-white/g, 'text-[#F4E3B2]'); // Vanilla
  content = content.replace(/fill-white/g, 'fill-[#F4E3B2]'); // Vanilla
  content = content.replace(/border-white/g, 'border-[#F4E3B2]'); // Vanilla
  content = content.replace(/bg-white/g, 'bg-[#F4E3B2]'); // Vanilla
  
  content = content.replace(/text-gray-300/g, 'text-[#947268]'); // Cinereous
  content = content.replace(/text-red-100/g, 'text-[#F4E3B2]'); // Vanilla
  content = content.replace(/text-red-50/g, 'text-[#F4E3B2]'); // Vanilla
  content = content.replace(/text-red-200/g, 'text-[#947268]'); // Cinereous
  content = content.replace(/text-red-400/g, 'text-[#947268]'); // Cinereous
  content = content.replace(/text-red-500/g, 'text-[#74070E]'); // Blood red
  content = content.replace(/text-red-600/g, 'text-[#74070E]'); // Blood red
  content = content.replace(/bg-red-600/g, 'bg-[#74070E]'); // Blood red
  
  content = content.replace(/bg-black/g, 'bg-[#1a0507]'); // Very dark black bean
  content = content.replace(/fill-black/g, 'fill-[#1a0507]'); // Very dark black bean
  
  // Some inline styles might have pure black #000, let's just make it #1a0507
  content = content.replace(/#000000/g, '#1a0507');
  
  fs.writeFileSync(filePath, content, 'utf8');
}

function walkDir(d) {
  const files = fs.readdirSync(d);
  for (const file of files) {
    const fullPath = path.join(d, file);
    if (fs.statSync(fullPath).isDirectory()) {
      walkDir(fullPath);
    } else if (fullPath.endsWith('.jsx')) {
      replaceColors(fullPath);
    }
  }
}

walkDir(dir);
// Also apply to App.jsx
replaceColors(path.join(__dirname, 'src/App.jsx'));
console.log('Colors replaced successfully!');
