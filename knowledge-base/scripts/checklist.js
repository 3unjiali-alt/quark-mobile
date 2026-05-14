/**
 * 使用检查清单
 * 确保每次读取设计时都使用精确工具
 */

const PRECISION_CHECKLIST = {
  // 读取前检查
  beforeReading: [
    {
      id: 'BR1',
      item: '确认使用 FigmaPrecisionReader',
      check: (code) => /FigmaPrecisionReader/.test(code),
      fix: '添加: const reader = new FigmaPrecisionReader();'
    },
    {
      id: 'BR2',
      item: '确认节点 ID 和文件 Key 正确',
      check: (code) => /nodeId.*=.*['"][0-9-]+['"]/.test(code),
      fix: '检查 nodeId 和 fileKey 参数'
    },
    {
      id: 'BR3',
      item: '确认设计令牌系统已加载',
      check: (code) => /quark-design-tokens\.json/.test(code),
      fix: '加载设计令牌系统文件'
    }
  ],

  // 读取中检查
  duringReading: [
    {
      id: 'DR1',
      item: '读取位置信息（使用 absoluteBoundingBox）',
      check: (code) => /absoluteBoundingBox/.test(code),
      fix: '使用 node.absoluteBoundingBox 而非 node.x/node.y'
    },
    {
      id: 'DR2',
      item: '读取尺寸信息（精确到像素）',
      check: (code) => /readSize/.test(code),
      fix: '使用 reader.readSize() 方法'
    },
    {
      id: 'DR3',
      item: '读取颜色信息（RGB → Hex 转换）',
      check: (code) => /rgbToHex/.test(code),
      fix: '使用 reader.rgbToHex() 方法'
    },
    {
      id: 'DR4',
      item: '映射到设计令牌',
      check: (code) => /mapToDesignTokens/.test(code),
      fix: '使用 reader.mapToDesignTokens() 方法'
    }
  ],

  // 读取后检查
  afterReading: [
    {
      id: 'AR1',
      item: '使用 DesignValidator 验证',
      check: (code) => /DesignValidator/.test(code),
      fix: '添加: const validator = new DesignValidator();'
    },
    {
      id: 'AR2',
      item: '检查位置偏差（> 1px 报警）',
      check: (code) => /validatePosition/.test(code),
      fix: '使用 validator.validatePosition() 方法'
    },
    {
      id: 'AR3',
      item: '检查颜色匹配（大小写敏感）',
      check: (code) => /validateColors/.test(code),
      fix: '使用 validator.validateColors() 方法'
    },
    {
      id: 'AR4',
      item: '生成验证报告',
      check: (code) => /generateReport/.test(code),
      fix: '使用 validator.generateReport() 方法'
    }
  ],

  // 代码生成检查
  codeGeneration: [
    {
      id: 'CG1',
      item: '使用设计令牌而非硬编码值',
      check: (code) => /var\(--[^)]+\)|designTokens\./.test(code),
      fix: '替换硬编码值为设计令牌'
    },
    {
      id: 'CG2',
      item: '生成精确 CSS 代码',
      check: (code) => /generateCSS/.test(code),
      fix: '使用 reader.generateCSS() 方法'
    },
    {
      id: 'CG3',
      item: '生成 React 样式对象',
      check: (code) => /generateReactStyle/.test(code),
      fix: '使用 reader.generateReactStyle() 方法'
    },
    {
      id: 'CG4',
      item: '保存验证报告',
      check: (code) => /generateReport/.test(code),
      fix: '使用 validator.generateReport() 方法'
    }
  ]
};

/**
 * 检查清单验证器
 */
class ChecklistValidator {
  constructor() {
    this.results = [];
  }

  /**
   * 验证代码是否符合检查清单
   */
  validate(code, stage = 'all') {
    const checks = this.getChecksForStage(stage);
    const results = [];

    checks.forEach(check => {
      const passed = check.check(code);
      results.push({
        id: check.id,
        item: check.item,
        passed,
        fix: check.fix
      });
    });

    this.results = results;
    return results;
  }

  /**
   * 获取指定阶段的检查项
   */
  getChecksForStage(stage) {
    if (stage === 'all') {
      return [
        ...PRECISION_CHECKLIST.beforeReading,
        ...PRECISION_CHECKLIST.duringReading,
        ...PRECISION_CHECKLIST.afterReading,
        ...PRECISION_CHECKLIST.codeGeneration
      ];
    }

    return PRECISION_CHECKLIST[stage] || [];
  }

  /**
   * 打印检查结果
   */
  printResults() {
    console.log('\n=== 使用检查清单 ===\n');

    const stages = ['beforeReading', 'duringReading', 'afterReading', 'codeGeneration'];
    const stageNames = {
      beforeReading: '读取前检查',
      duringReading: '读取中检查',
      afterReading: '读取后检查',
      codeGeneration: '代码生成检查'
    };

    stages.forEach(stage => {
      const stageResults = this.results.filter(r => {
        const checks = this.getChecksForStage(stage);
        return checks.some(c => c.id === r.id);
      });

      if (stageResults.length > 0) {
        console.log(`📁 ${stageNames[stage]}:`);

        stageResults.forEach(result => {
          const status = result.passed ? '✅' : '❌';
          console.log(`  ${status} ${result.item}`);

          if (!result.passed) {
            console.log(`     💡 建议: ${result.fix}`);
          }
        });

        console.log('');
      }
    });

    // 统计
    const passedCount = this.results.filter(r => r.passed).length;
    const totalCount = this.results.length;
    const passRate = Math.round((passedCount / totalCount) * 100);

    console.log(`📊 检查结果: ${passedCount}/${totalCount} 通过 (${passRate}%)`);
  }

  /**
   * 生成检查报告
   */
  generateReport() {
    const passedCount = this.results.filter(r => r.passed).length;
    const failedItems = this.results.filter(r => !r.passed);

    return {
      timestamp: new Date().toISOString(),
      summary: {
        total: this.results.length,
        passed: passedCount,
        failed: this.results.length - passedCount,
        passRate: Math.round((passedCount / this.results.length) * 100)
      },
      failedItems: failedItems.map(item => ({
        id: item.id,
        item: item.item,
        fix: item.fix
      }))
    };
  }
}

/**
 * 快速检查函数
 */
function quickCheck(code) {
  const validator = new ChecklistValidator();
  const results = validator.validate(code);
  validator.printResults();
  return validator.generateReport();
}

module.exports = {
  PRECISION_CHECKLIST,
  ChecklistValidator,
  quickCheck
};

// 如果直接运行此文件
if (require.main === module) {
  // 示例代码
  const exampleCode = `
    const reader = new FigmaPrecisionReader();
    const design = reader.readPrecisionDesign(figmaNode);
    const validator = new DesignValidator();
    const result = validator.validateComponent(figmaNode, expectedDesign);
  `;

  quickCheck(exampleCode);
}
