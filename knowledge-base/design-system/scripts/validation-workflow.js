/**
 * Validation Workflow
 * Complete workflow for validating generated designs
 */

const fs = require('fs');
const path = require('path');
const DesignValidator = require('./design-validator');
const SchemaValidator = require('./validate-schemas');

class ValidationWorkflow {
  constructor() {
    this.designValidator = new DesignValidator();
    this.schemaValidator = new SchemaValidator();
  }

  /**
   * Complete validation workflow for generated design
   */
  async validateGeneratedDesign(designNode, options = {}) {
    const results = {
      schemaValidation: null,
      designValidation: null,
      componentValidation: null,
      overall: null
    };

    // Step 1: Schema validation
    results.schemaValidation = this.validateSchema(designNode);

    // Step 2: Design validation
    results.designValidation = this.designValidator.validateNode(designNode);

    // Step 3: Component validation (if applicable)
    if (designNode.componentName) {
      results.componentValidation = this.designValidator.validateComponent(
        designNode.componentName,
        designNode.variant || {},
        designNode.state || 'default'
      );
    }

    // Step 4: Overall assessment
    results.overall = this.assessOverallValidity(results);

    return results;
  }

  /**
   * Validate against JSON schema
   */
  validateSchema(designNode) {
    // For simplicity, we'll validate the structure matches expected patterns
    const requiredFields = ['type', 'styles'];
    const errors = [];

    requiredFields.forEach(field => {
      if (!designNode[field]) {
        errors.push(`Missing required field: ${field}`);
      }
    });

    return {
      valid: errors.length === 0,
      errors,
      nodeType: designNode.type
    };
  }

  /**
   * Assess overall validity
   */
  assessOverallValidity(results) {
    const validations = [
      results.schemaValidation,
      results.designValidation,
      results.componentValidation
    ].filter(Boolean);

    const allValid = validations.every(v => v.valid);
    const allErrors = validations.flatMap(v => v.errors || []);

    return {
      valid: allValid,
      errors: allErrors,
      score: allValid ? 100 : Math.max(0, 100 - (allErrors.length * 10))
    };
  }

  /**
   * Generate detailed validation report
   */
  generateDetailedReport(results) {
    const report = {
      timestamp: new Date().toISOString(),
      summary: {
        overall: results.overall.valid ? 'PASS' : 'FAIL',
        score: results.overall.score,
        issues: results.overall.errors.length
      },
      sections: {
        schema: {
          status: results.schemaValidation.valid ? 'PASS' : 'FAIL',
          errors: results.schemaValidation.errors
        },
        design: {
          status: results.designValidation.valid ? 'PASS' : 'FAIL',
          errors: results.designValidation.errors
        },
        components: results.componentValidation ? {
          status: results.componentValidation.valid ? 'PASS' : 'FAIL',
          errors: results.componentValidation.errors
        } : null
      },
      recommendations: this.generateRecommendations(results)
    };

    return report;
  }

  /**
   * Generate recommendations based on validation results
   */
  generateRecommendations(results) {
    const recommendations = [];

    if (!results.schemaValidation.valid) {
      recommendations.push({
        category: 'Schema',
        priority: 'High',
        message: 'Fix schema validation errors',
        actions: results.schemaValidation.errors
      });
    }

    if (!results.designValidation.valid) {
      recommendations.push({
        category: 'Design',
        priority: 'High',
        message: 'Fix design validation errors',
        actions: results.designValidation.errors
      });
    }

    if (results.componentValidation && !results.componentValidation.valid) {
      recommendations.push({
        category: 'Component',
        priority: 'Medium',
        message: 'Fix component validation errors',
        actions: results.componentValidation.errors
      });
    }

    return recommendations;
  }

  /**
   * Validate design file
   */
  async validateDesignFile(filePath) {
    try {
      const designData = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      return await this.validateGeneratedDesign(designData);
    } catch (error) {
      return {
        overall: {
          valid: false,
          errors: [`Failed to read or parse design file: ${error.message}`],
          score: 0
        }
      };
    }
  }

  /**
   * Batch validate multiple designs
   */
  async batchValidate(designsDir) {
    const results = [];
    const files = fs.readdirSync(designsDir).filter(f => f.endsWith('.json'));

    for (const file of files) {
      const filePath = path.join(designsDir, file);
      const result = await this.validateDesignFile(filePath);
      results.push({
        file,
        ...result
      });
    }

    return results;
  }
}

// CLI Interface
if (require.main === module) {
  const workflow = new ValidationWorkflow();

  const command = process.argv[2];
  const input = process.argv[3];

  switch (command) {
    case 'validate-design':
      workflow.validateDesignFile(input).then(result => {
        console.log(JSON.stringify(result, null, 2));
      });
      break;

    case 'batch-validate':
      workflow.batchValidate(input).then(results => {
        console.log(JSON.stringify(results, null, 2));
      });
      break;

    default:
      console.log('Usage:');
      console.log('  node validation-workflow.js validate-design <path-to-design-json>');
      console.log('  node validation-workflow.js batch-validate <path-to-designs-directory>');
  }
}

module.exports = ValidationWorkflow;
