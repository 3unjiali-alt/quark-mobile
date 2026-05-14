/**
 * 知识库结构验证脚本
 * 验证知识库目录结构和文件完整性
 */

const fs = require('fs');
const path = require('path');

class KnowledgeBaseValidator {
  constructor() {
    this.baseDir = path.join(__dirname, '..');
    this.errors = [];
    this.warnings = [];
  }

  /**
   * 检查文件是否存在
   */
  checkFile(filePath, description) {
    const fullPath = path.join(this.baseDir, filePath);
    if (!fs.existsSync(fullPath)) {
      this.errors.push(`❌ 缺失文件: ${description} (${filePath})`);
      return false;
    }
    console.log(`✅ ${description}: ${filePath}`);
    return true;
  }

  /**
   * 检查目录是否存在
   */
  checkDir(dirPath, description) {
    const fullPath = path.join(this.baseDir, dirPath);
    if (!fs.existsSync(fullPath) || !fs.statSync(fullPath).isDirectory()) {
      this.errors.push(`❌ 缺失目录: ${description} (${dirPath})`);
      return false;
    }
    console.log(`✅ ${description}: ${dirPath}`);
    return true;
  }

  /**
   * 验证 JSON 文件格式
   */
  validateJSON(filePath, description) {
    const fullPath = path.join(this.baseDir, filePath);
    try {
      const content = fs.readFileSync(fullPath, 'utf8');
      JSON.parse(content);
      console.log(`✅ JSON 格式正确: ${description}`);
      return true;
    } catch (error) {
      this.errors.push(`❌ JSON 格式错误: ${description} - ${error.message}`);
      return false;
    }
  }

  /**
   * 验证 Markdown 文件
   */
  validateMarkdown(filePath, description) {
    const fullPath = path.join(this.baseDir, filePath);
    try {
      const content = fs.readFileSync(fullPath, 'utf8');
      if (content.length === 0) {
        this.warnings.push(`⚠️  文件为空: ${description}`);
      }
      console.log(`✅ Markdown 文件正常: ${description}`);
      return true;
    } catch (error) {
      this.errors.push(`❌ 读取文件失败: ${description} - ${error.message}`);
      return false;
    }
  }

  /**
   * 检查设计 Token 结构
   */
  checkDesignTokens() {
    console.log('\n=== 检查设计 Token 结构 ===');
    const tokenFile = 'quark-design-tokens.json';
    if (this.checkFile(tokenFile, '设计 Token 文件')) {
      this.validateJSON(tokenFile, '设计 Token');

      const content = JSON.parse(fs.readFileSync(path.join(this.baseDir, tokenFile), 'utf8'));

      // 检查必需的顶级字段
      const requiredFields = ['colors', 'spacing', 'typography', 'radius'];
      requiredFields.forEach(field => {
        if (!content[field]) {
          this.errors.push(`❌ 设计 Token 缺少必需字段: ${field}`);
        }
      });

      // 检查颜色系统
      if (content.colors) {
        if (!content.colors.primitives) {
          this.warnings.push('⚠️  设计 Token 缺少原始颜色定义');
        }
        if (!content.colors.semantic) {
          this.warnings.push('⚠️  设计 Token 缺少语义颜色定义');
        }
      }
    }
  }

  /**
   * 检查组件规范结构
   */
  checkComponentSpecs() {
    console.log('\n=== 检查组件规范结构 ===');
    const specFile = 'quark-component-specs.json';
    if (this.checkFile(specFile, '组件规范文件')) {
      this.validateJSON(specFile, '组件规范');

      const content = JSON.parse(fs.readFileSync(path.join(this.baseDir, specFile), 'utf8'));

      // 检查是否有组件定义
      const componentCount = Object.keys(content).length;
      if (componentCount === 0) {
        this.warnings.push('⚠️  组件规范文件为空');
      } else {
        console.log(`   发现 ${componentCount} 个组件定义`);
      }
    }
  }

  /**
   * 检查布局模式结构
   */
  checkLayoutPatterns() {
    console.log('\n=== 检查布局模式结构 ===');
    const patternFile = 'quark-layout-patterns.json';
    if (this.checkFile(patternFile, '布局模式文件')) {
      this.validateJSON(patternFile, '布局模式');

      const content = JSON.parse(fs.readFileSync(path.join(this.baseDir, patternFile), 'utf8'));

      // 检查是否有布局模式定义
      const patternCount = Object.keys(content).length;
      if (patternCount === 0) {
        this.warnings.push('⚠️  布局模式文件为空');
      } else {
        console.log(`   发现 ${patternCount} 个布局模式`);
      }
    }
  }

  /**
   * 检查代码映射结构
   */
  checkCodeMappings() {
    console.log('\n=== 检查代码映射结构 ===');
    const mappingFile = 'quark-code-mappings.json';
    if (this.checkFile(mappingFile, '代码映射文件')) {
      this.validateJSON(mappingFile, '代码映射');

      const content = JSON.parse(fs.readFileSync(path.join(this.baseDir, mappingFile), 'utf8'));

      // 检查映射内容
      if (content.nodeTypes || content.properties || content.components) {
        console.log('   代码映射文件包含映射定义');
      } else {
        this.warnings.push('⚠️  代码映射文件可能缺少映射定义');
      }
    }
  }

  /**
   * 检查提示词模板结构
   */
  checkPrompts() {
    console.log('\n=== 检查提示词模板结构 ===');
    const promptsDir = 'prompts';

    if (this.checkDir(promptsDir, '提示词目录')) {
      const promptFiles = [
        { file: 'system_prompt.md', desc: '系统提示词' },
        { file: 'component_generation.md', desc: '组件生成提示词' },
        { file: 'layout_generation.md', desc: '布局生成提示词' }
      ];

      promptFiles.forEach(({ file, desc }) => {
        this.checkFile(`prompts/${file}`, desc);
        this.validateMarkdown(`prompts/${file}`, desc);
      });
    }
  }

  /**
   * 检查目录结构
   */
  checkDirectoryStructure() {
    console.log('\n=== 检查目录结构 ===');

    // 检查必需的目录
    const requiredDirs = [
      { path: 'prompts', desc: '提示词目录' },
      { path: 'scripts', desc: '脚本目录' },
      { path: 'schemas', desc: 'Schema 目录' }
    ];

    requiredDirs.forEach(({ path, desc }) => {
      this.checkDir(path, desc);
    });
  }

  /**
   * 生成验证报告
   */
  generateReport() {
    console.log('\n' + '='.repeat(50));
    console.log('知识库结构验证报告');
    console.log('='.repeat(50));

    if (this.errors.length === 0 && this.warnings.length === 0) {
      console.log('✅ 所有检查通过！知识库结构完整。');
      return true;
    }

    if (this.errors.length > 0) {
      console.log(`\n❌ 发现 ${this.errors.length} 个错误:`);
      this.errors.forEach(error => console.log(`   ${error}`));
    }

    if (this.warnings.length > 0) {
      console.log(`\n⚠️  发现 ${this.warnings.length} 个警告:`);
      this.warnings.forEach(warning => console.log(`   ${warning}`));
    }

    console.log('\n' + '='.repeat(50));
    return this.errors.length === 0;
  }

  /**
   * 运行完整验证
   */
  validate() {
    console.log('开始验证知识库结构...\n');

    this.checkDirectoryStructure();
    this.checkDesignTokens();
    this.checkComponentSpecs();
    this.checkLayoutPatterns();
    this.checkCodeMappings();
    this.checkPrompts();

    return this.generateReport();
  }
}

// CLI 接口
if (require.main === module) {
  const validator = new KnowledgeBaseValidator();
  const isValid = validator.validate();
  process.exit(isValid ? 0 : 1);
}

module.exports = KnowledgeBaseValidator;