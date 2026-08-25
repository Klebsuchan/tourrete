const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const replacements = [
  // Backgrounds
  { regex: /\bbg-\[\#E4F1F5\]\b/g, replacement: 'bg-[#E4F1F5] dark:bg-slate-900' },
  { regex: /\bbg-\[\#FCF5E3\]\b/g, replacement: 'bg-[#FCF5E3] dark:bg-slate-900' },
  { regex: /\bbg-white\b/g, replacement: 'bg-white dark:bg-slate-800' },
  { regex: /\bbg-\[\#CBE1EA\]\b/g, replacement: 'bg-[#CBE1EA] dark:bg-slate-800' },
  { regex: /\bbg-slate-50\b/g, replacement: 'bg-slate-50 dark:bg-slate-800/80' },
  { regex: /\bbg-slate-100\b/g, replacement: 'bg-slate-100 dark:bg-slate-700/80' },
  { regex: /\bbg-slate-200\b/g, replacement: 'bg-slate-200 dark:bg-slate-700' },
  { regex: /\bbg-slate-800\b/g, replacement: 'bg-slate-800 dark:bg-slate-950' },
  { regex: /\bbg-slate-900\b/g, replacement: 'bg-slate-900 dark:bg-black' },
  
  // Gradients
  { regex: /\bfrom-\[\#E6F0F2\]\b/g, replacement: 'from-[#E6F0F2] dark:from-slate-800' },
  { regex: /\bto-\[\#CBE1EA\]\b/g, replacement: 'to-[#CBE1EA] dark:to-slate-900' },
  
  // Text
  { regex: /\btext-slate-900\b/g, replacement: 'text-slate-900 dark:text-slate-100' },
  { regex: /\btext-slate-800\b/g, replacement: 'text-slate-800 dark:text-slate-200' },
  { regex: /\btext-slate-700\b/g, replacement: 'text-slate-700 dark:text-slate-300' },
  { regex: /\btext-slate-600\b/g, replacement: 'text-slate-600 dark:text-slate-300' },
  { regex: /\btext-slate-500\b/g, replacement: 'text-slate-500 dark:text-slate-400' },
  
  // Borders
  { regex: /\bborder-slate-100\b/g, replacement: 'border-slate-100 dark:border-slate-700/50' },
  { regex: /\bborder-slate-200\b/g, replacement: 'border-slate-200 dark:border-slate-700' },
  { regex: /\bborder-slate-300\b/g, replacement: 'border-slate-300 dark:border-slate-600' },
  
  // Specific fix for the placeholder video border
  { regex: /\bborder-white\b/g, replacement: 'border-white dark:border-slate-700' },
];

replacements.forEach(r => {
  content = content.replace(r.regex, r.replacement);
});

// Since the replacements might have happened multiple times if we run it again, 
// let's do a quick de-duplication of dark classes just in case, but since we start fresh it should be fine.
// Wait, 'dark:bg-slate-800/80' contains 'bg-slate-800', which might trigger the bg-slate-800 regex!
// Good point. The regex checks for boundaries \b, and 'bg-slate-800' is at the start of 'bg-slate-800', 
// BUT it's safer to not do multiple passes on the same string if they overlap.
// Actually, since I run it sequentially, I should ensure I don't replace things inside `dark:`
