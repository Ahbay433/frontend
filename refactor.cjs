const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');
const componentsDir = path.join(srcDir, 'components');
const layoutsDir = path.join(componentsDir, 'layouts');
const uiDir = path.join(componentsDir, 'ui');
const featuresDir = path.join(componentsDir, 'features');

// Create directories
[layoutsDir, uiDir, featuresDir].forEach(dir => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
});

const componentMap = {
  layouts: ['Navbar', 'Footer'],
  ui: ['DarkModeToggle', 'Loader', 'ErrorMessage', 'SearchBar', 'SearchSuggestions', 'WordCard'],
  features: ['Antonyms', 'DailySentences', 'ExampleSentence', 'Grammar', 'Idioms', 'Meaning', 'OneWordSubstitution', 'PhrasalVerbs', 'Pronunciation', 'Quiz', 'Synonyms', 'Translation', 'WordGames', 'WordOfTheDay']
};

// Move components
Object.keys(componentMap).forEach(category => {
  const targetDir = path.join(componentsDir, category);
  componentMap[category].forEach(comp => {
    const oldPath = path.join(componentsDir, comp);
    const newPath = path.join(targetDir, comp);
    if (fs.existsSync(oldPath)) {
      fs.renameSync(oldPath, newPath);
    }
  });
});

// Update imports
function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    const dirPath = path.join(dir, f);
    const isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walkDir(dirPath, callback) : callback(path.join(dir, f));
  });
}

walkDir(srcDir, function(filePath) {
  if (filePath.endsWith('.jsx') || filePath.endsWith('.js')) {
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;

    Object.keys(componentMap).forEach(category => {
      componentMap[category].forEach(comp => {
        // Regex to match imports from components/CompName
        // Example: import Navbar from "../../components/Navbar/Navbar";
        // Or: import DarkModeToggle from "../DarkModeToggle/DarkModeToggle";
        
        // This regex looks for imports pointing directly to the component folder
        // either via ../components/CompName or ../CompName
        
        // Replace in files importing from components/...
        const regex1 = new RegExp(`(['"])(.*?)components/${comp}/${comp}(['"])`, 'g');
        if (regex1.test(content)) {
          content = content.replace(regex1, `$1$2components/${category}/${comp}/${comp}$3`);
          modified = true;
        }

        const regex1a = new RegExp(`(['"])(.*?)components/${comp}(['"])`, 'g');
        if (regex1a.test(content)) {
          content = content.replace(regex1a, `$1$2components/${category}/${comp}$3`);
          modified = true;
        }

        // Specifically for Navbar importing DarkModeToggle
        if (filePath.includes('Navbar.jsx') && comp === 'DarkModeToggle') {
            const regex2 = new RegExp(`(['"])\\.\\./DarkModeToggle/DarkModeToggle(['"])`, 'g');
            if (regex2.test(content)) {
              content = content.replace(regex2, `$1../../ui/DarkModeToggle/DarkModeToggle$2`);
              modified = true;
            }
        }
      });
    });

    if (modified) {
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`Updated ${filePath}`);
    }
  }
});
