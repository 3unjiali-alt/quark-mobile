/**
 * 自动化检查脚本
 * 检查是否使用了精确读取工具和设计令牌
 */

const fs = require('fs');
const path = require('path');

class AutoCheck {
  constructor() {
    this.issues = [];
    this.warnings = [];
  }

  /**
   * 检查目录中的文件
   */
  checkDirectory(directory) {
    console.log(`\n🔍 检查目录: ${directory}\n`);

    const files = this.getFiles(directory);
    let totalIssues = 0;

    files.forEach(file => {
      if (file.endsWith('.tsx') || file.endsWith('.ts') || file.endsWith('.jsx') || file.endsWith('.js')) {
        const result = this.checkFile(file);
        totalIssues += result.issues.length + result.warnings.length;

        if (result.issues.length > 0 || result.warnings.length > 0) {
          this.printFileResult(file, result);
        }
      }
    });

    console.log(`\n📊 总计: ${totalIssues} 个问题\n`);
    return totalIssues === 0;
  }

  /**
   * 获取目录下所有文件
   */
  getFiles(dir) {
    const files = [];

    function walk(currentPath) {
      const items = fs.readdirSync(currentPath);

      items.forEach(item => {
        const fullPath = path.join(currentPath, item);
        const stat = fs.statSync(fullPath);

        if (stat.isDirectory()) {
          walk(fullPath);
        } else {
          files.push(fullPath);
        }
      });
    }

    walk(dir);
    return files;
  }

  /**
   * 检查单个文件
   */
  checkFile(filePath) {
    const content = fs.readFileSync(filePath, 'utf8');
    const issues = [];
    const warnings = [];

    // 检查 1: 是否使用精确读取工具
    if (!this.checkPrecisionUsage(content)) {
      issues.push({
        type: 'MISSING_PRECISION_READER',
        message: '未使用 FigmaPrecisionReader'
      });
    }

    // 检查 2: 是否使用设计验证
    if (!this.checkDesignValidation(content)) {
      warnings.push({
        type: 'MISSING_VALIDATION',
        message: '未使用 DesignValidator'
      });
    }

    // 检查 3: 设计令牌使用
    const tokenResult = this.checkDesignTokens(content);
    if (!tokenResult.valid) {
      issues.push(...tokenResult.issues);
    }

    // 检查 4: 硬编码值
    const hardcodedResult = this.checkHardcodedValues(content);
    if (hardcodedResult.issues.length > 0) {
      warnings.push(...hardcodedResult.warnings);
    }

    return { issues, warnings };
  }

  /**
   * 检查是否使用精确读取工具
   */
  checkPrecisionUsage(code) {
    const requiredPatterns = [
      /FigmaPrecisionReader/,
      /readPrecisionDesign/
    ];

    return requiredPatterns.every(pattern => pattern.test(code));
  }

  /**
   * 检查是否使用设计验证
   */
  checkDesignValidation(code) {
    const patterns = [
      /DesignValidator/,
      /validateComponent/
    ];

    return patterns.some(pattern => pattern.test(code));
  }

  /**
   * 检查设计令牌使用
   */
  checkDesignTokens(code) {
    const issues = [];

    // 检查是否使用 CSS 变量
    const hasCssVariables = /var\(--[^)]+\)/.test(code);

    // 检查是否使用 designTokens 对象
    const hasDesignTokens = /designTokens\./.test(code);

    if (!hasCssVariables && !hasDesignTokens) {
      issues.push({
        type: 'MISSING_DESIGN_TOKENS',
        message: '未使用设计令牌（CSS 变量或 designTokens 对象）'
      });
    }

    return {
      valid: issues.length === 0,
      issues
    };
  }

  /**
   * 检查硬编码值
   */
  checkHardcodedValues(code) {
    const warnings = [];
    const issues = [];

    // 检查 Hex 颜色（排除设计令牌引用）
    const hexColorPattern = /#[0-9A-F]{6}(?!\s*\})/gi;
    const hexMatches = code.match(hexColorPattern);

    if (hexMatches) {
      hexMatches.forEach(color => {
        // 排除已知的设计令牌颜色
        if (!this.isDesignTokenColor(color)) {
          warnings.push({
            type: 'HARDCODED_COLOR',
            message: `硬编码颜色: ${color}`
          });
        }
      });
    }

    // 检查像素值（排除设计令牌引用）
    const pixelPattern = /(?<!var\(--[^)]*)\d+px(?![^}]*\))/g;
    const pixelMatches = code.match(pixelPattern);

    if (pixelMatches) {
      pixelMatches.forEach(pixel => {
        warnings.push({
          type: 'HARDCODED_PIXEL',
          message: `硬编码像素值: ${pixel}`
        });
      });
    }

    return {
      warnings,
      issues
    };
  }

  /**
   * 检查是否为设计令牌颜色
   */
  isDesignTokenColor(color) {
    const designTokenColors = [
      '#0F101E', '#3E4257', '#62697A', '#FFFFFF',
      '#0D53FF', '#FF002F', '#FB9300', '#00C3AB',
      '#FF594D', '#FF6F3D', '#DCB470', '#F8F8FA',
      '#F3F3F5'
    ];

    return designTokenColors.includes(color.toUpperCase());
  }

  /**
   * 打印文件检查结果
   */
  printFileResult(filePath, result) {
    const relativePath = path.relative(process.cwd(), filePath);

    console.log(`📄 ${relativePath}`);

    if (result.issues.length > 0) {
      console.log('  ❌ 问题:');
      result.issues.forEach(issue => {
        console.log(`    - ${issue.message}`);
      });
    }

    if (result.warnings.length > 0) {
      console.log('  ⚠️ 警告:');
      result.warnings.forEach(warning => {
        console.log(`    - ${warning.message}`);
      });
    }

    console.log('');
  }

  /**
   * 生成检查报告
   */
  generateReport() {
    const report = {
      timestamp: new Date().toISOString(),
      totalIssues: this.issues.length,
      totalWarnings: this.warnings.length,
      issues: this.issues,
      warnings: this.warnings
    };

    const reportPath = path.join(__dirname, '../check-reports');
    if (!fs.existsSync(reportPath)) {
      fs.mkdirSync(reportPath, { recursive: true });
    }

    const fileName = `check-report-${Date.now()}.json`;
    fs.writeFileSync(
      path.join(reportPath, fileName),
      JSON.stringify(report, null, 2)
    );

    return report;
  }

  /**
   * 运行完整检查
   */
  run() {
    console.log('🚀 开始自动化检查\n');

    // 检查组件目录
    const componentsDir = path.join(__dirname, '../components');
    if (fs.existsSync(componentsDir)) {
      this.checkDirectory(componentsDir);
    }

    // 检查示例目录
    const examplesDir = path.join(__dirname, '../examples');
    if (fs.existsSync(examplesDir)) {
      this.checkDirectory(examplesDir);
    }

    // 生成报告
    const report = this.generateReport();

    console.log('=== 检查完成 ===');
    console.log(`问题: ${report.totalIssues}`);
    console.log(`警告: ${report.totalWarnings}`);
    console.log(`报告已保存: check-reports/${report.timestamp}.json\n`);

    return report.totalIssues === 0;
  }
}

module.exports = AutoCheck;

// 如果直接运行此文件
if (require.main === module) {
  const checker = new AutoCheck();
  const success = checker.run();
  process.exit(success ? 0 : 1);
}
