/**
 * Schema Validation Script
 * Validates design tokens and component specifications against JSON schemas
 */

const fs = require('fs');
const path = require('path');
const Ajv = require('ajv');

class SchemaValidator {
  constructor() {
    this.ajv = new Ajv({ allErrors: true, verbose: true });
    this.schemas = {};
    this.loadSchemas();
  }

  loadSchemas() {
    const schemasDir = path.join(__dirname, '../schemas');
    const schemaFiles = fs.readdirSync(schemasDir).filter(f => f.endsWith('.json'));

    schemaFiles.forEach(file => {
      const schemaName = path.basename(file, '.json');
      const schemaPath = path.join(schemasDir, file);
      const schema = JSON.parse(fs.readFileSync(schemaPath, 'utf8'));
      this.schemas[schemaName] = schema;
      this.ajv.addSchema(schema, schemaName);
    });
  }

  validateDesignTokens(tokens) {
    const validate = this.ajv.getSchema('design-tokens-schema');
    const valid = validate(tokens);

    if (!valid) {
      return {
        valid: false,
        errors: validate.errors.map(err => ({
          path: err.instancePath,
          message: err.message,
          params: err.params
        }))
      };
    }

    return { valid: true, errors: [] };
  }

  validateComponentSpec(spec) {
    const validate = this.ajv.getSchema('component-specs-schema');
    const valid = validate(spec);

    if (!valid) {
      return {
        valid: false,
        errors: validate.errors.map(err => ({
          path: err.instancePath,
          message: err.message,
          params: err.params
        }))
      };
    }

    return { valid: true, errors: [] };
  }

  validateAllComponents(componentsDir) {
    const results = [];
    const componentFiles = fs.readdirSync(componentsDir).filter(f => f.endsWith('.json'));

    componentFiles.forEach(file => {
      const filePath = path.join(componentsDir, file);
      const component = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      const validation = this.validateComponentSpec(component);

      results.push({
        file,
        ...validation
      });
    });

    return results;
  }

  generateReport(results) {
    const report = {
      summary: {
        total: results.length,
        valid: results.filter(r => r.valid).length,
        invalid: results.filter(r => !r.valid).length
      },
      details: results
    };

    return report;
  }
}

// CLI Interface
if (require.main === module) {
  const validator = new SchemaValidator();

  const command = process.argv[2];
  const target = process.argv[3];

  switch (command) {
    case 'validate-tokens':
      const tokensPath = path.join(__dirname, '../design-tokens.json');
      const tokens = JSON.parse(fs.readFileSync(tokensPath, 'utf8'));
      const result = validator.validateDesignTokens(tokens);
      console.log(JSON.stringify(result, null, 2));
      break;

    case 'validate-components':
      const componentsDir = path.join(__dirname, '../components');
      const results = validator.validateAllComponents(componentsDir);
      const report = validator.generateReport(results);
      console.log(JSON.stringify(report, null, 2));
      break;

    default:
      console.log('Usage:');
      console.log('  node validate-schemas.js validate-tokens');
      console.log('  node validate-schemas.js validate-components');
  }
}

module.exports = SchemaValidator;
