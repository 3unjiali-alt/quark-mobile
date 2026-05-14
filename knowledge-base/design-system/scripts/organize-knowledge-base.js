/**
 * Organize Knowledge Base Script
 * Reorganizes knowledge base files to match the desired structure
 */

const fs = require('fs');
const path = require('path');

class KnowledgeBaseOrganizer {
  constructor() {
    this.baseDir = path.join(__dirname, '..');
    this.actions = [];
  }

  /**
   * Rename file with backup
   */
  renameFile(oldPath, newPath) {
    if (fs.existsSync(oldPath) && !fs.existsSync(newPath)) {
      fs.renameSync(oldPath, newPath);
      this.actions.push(`Renamed: ${path.basename(oldPath)} → ${path.basename(newPath)}`);
      return true;
    }
    return false;
  }

  /**
   * Copy file
   */
  copyFile(source, destination) {
    if (fs.existsSync(source) && !fs.existsSync(destination)) {
      fs.copyFileSync(source, destination);
      this.actions.push(`Copied: ${path.basename(source)} → ${path.basename(destination)}`);
      return true;
    }
    return false;
  }

  /**
   * Merge component specs into single file
   */
  mergeComponentSpecs() {
    const componentsDir = path.join(this.baseDir, 'components');
    const componentFiles = fs.readdirSync(componentsDir).filter(f => f.endsWith('.json'));

    const mergedSpecs = {};

    componentFiles.forEach(file => {
      const componentName = path.basename(file, '.json');
      const content = JSON.parse(fs.readFileSync(path.join(componentsDir, file), 'utf8'));
      mergedSpecs[componentName] = content;
    });

    const outputPath = path.join(this.baseDir, 'quark-component-specs.json');
    fs.writeFileSync(outputPath, JSON.stringify(mergedSpecs, null, 2));
    this.actions.push(`Created: quark-component-specs.json (merged ${componentFiles.length} components)`);
  }

  /**
   * Organize prompts directory
   */
  organizePrompts() {
    const promptsDir = path.join(this.baseDir, 'prompts');

    // Rename files to match desired structure
    const renameMap = {
      'component-prompt.md': 'component_generation.md',
      'layout-prompt.md': 'layout_generation.md'
    };

    for (const [oldName, newName] of Object.entries(renameMap)) {
      const oldPath = path.join(promptsDir, oldName);
      const newPath = path.join(promptsDir, newName);
      this.renameFile(oldPath, newPath);
    }
  }

  /**
   * Organize mappings
   */
  organizeMappings() {
    const mappingsDir = path.join(this.baseDir, 'mappings');
    const oldPath = path.join(mappingsDir, 'figma-to-code-mappings.json');
    const newPath = path.join(this.baseDir, 'quark-code-mappings.json');

    this.copyFile(oldPath, newPath);
  }

  /**
   * Create summary file
   */
  createSummary() {
    const summary = {
      timestamp: new Date().toISOString(),
      structure: {
        design_tokens: 'design-tokens.json',
        component_specs: 'quark-component-specs.json',
        layout_patterns: 'layout-patterns.json',
        code_mappings: 'quark-code-mappings.json',
        prompts: {
          system: 'prompts/system-prompt.md',
          component: 'prompts/component_generation.md',
          layout: 'prompts/layout_generation.md'
        }
      },
      actions: this.actions
    };

    const summaryPath = path.join(this.baseDir, 'organization-summary.json');
    fs.writeFileSync(summaryPath, JSON.stringify(summary, null, 2));
    this.actions.push(`Created: organization-summary.json`);
  }

  /**
   * Run organization
   */
  organize() {
    console.log('Organizing knowledge base structure...\n');

    // Merge component specs
    this.mergeComponentSpecs();

    // Organize prompts
    this.organizePrompts();

    // Organize mappings
    this.organizeMappings();

    // Create summary
    this.createSummary();

    // Print results
    console.log('Organization complete!\n');
    console.log('Actions taken:');
    this.actions.forEach(action => console.log(`  - ${action}`));

    console.log('\nNew structure:');
    console.log('  knowledge-base/');
    console.log('  ├── design-tokens.json');
    console.log('  ├── quark-component-specs.json');
    console.log('  ├── layout-patterns.json');
    console.log('  ├── quark-code-mappings.json');
    console.log('  └── prompts/');
    console.log('      ├── system-prompt.md');
    console.log('      ├── component_generation.md');
    console.log('      └── layout_generation.md');
  }
}

// Run organizer
if (require.main === module) {
  const organizer = new KnowledgeBaseOrganizer();
  organizer.organize();
}

module.exports = KnowledgeBaseOrganizer;
