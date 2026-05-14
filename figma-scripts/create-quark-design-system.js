/**
 * create-quark-design-system.js
 *
 * Orchestrates the creation of the Quark Mobile design system in Figma.
 * Follows the figma-generate-library workflow:
 * Phase 1: Foundations (Variables, Tokens)
 * Phase 2: File Structure (Pages, Documentation)
 *
 * This script is designed to be executed via the Figma Plugin API (use_figma tool).
 */

// --- Configuration ---
const FILE_KEY = 'wSrmWpmZBoUGq8AwFYZiCz'; // Target Figma file key
const RUN_ID = 'quark-mobile-v1-' + Date.now();

// --- Token Definitions (Based on Quark Mobile Spec) ---

// 1. Primitives (Colors) - Updated to use Quark specification
const primitiveColors = {
  'darkest': '#0F101E',
  'darker': '#3E4257',
  'dark': '#62697A',
  'dark-light': '#62697A',
  'dark-lighter': '#62697A',
  'white': '#FFFFFF',
  'primary': '#0D53FF',
  'query-red': '#FF002F',
  'yellow': '#FB9300',
  'green': '#00C3AB',
  'red': '#FF594D',
  'orange': '#FF6F3D',
  'gold': '#DCB470',
  'gold-light': '#FFB700',
  'gold-text': '#c4823e',
  'primary-light': '#0D53FF',
  'line': '#F8F8FA',
  'line-button': '#F8F8FA',
  'line-card': '#F3F3F5',
  'bg': '#FFFFFF',
  'bg-button': '#F8F8FA'
};

// 2. Semantic Colors (Light Mode) - Updated to use Quark specification
const semanticColorsLight = {
  'color/bg/primary': 'primitives/bg',
  'color/bg/secondary': 'primitives/line',
  'color/bg/tertiary': 'primitives/line-card',
  'color/text/primary': 'primitives/darkest',
  'color/text/secondary': 'primitives/dark',
  'color/text/inverse': 'primitives/white',
  'color/brand/primary': 'primitives/primary',
  'color/brand/primary-hover': 'primitives/primary-light',
  'color/border/default': 'primitives/line',
  'color/status/error': 'primitives/red',
  'color/status/success': 'primitives/green',
  'color/status/warning': 'primitives/yellow',
  'color/bg/gold-weak': 'primitives/gold-light',
  'color/text/gold': 'primitives/gold-text'
};

// 3. Spacing - Updated to use Quark specification
const spacingTokens = {
  'spacing/0': 0,
  'spacing/gap-xs': 2,
  'spacing/gap-s': 4,
  'spacing/gap-m': 8,
  'spacing/gap-l': 12,
  'spacing/gap-xl-s': 16,
  'spacing/gap-xl': 20,
  'spacing/gap-xxl': 24
};

// 4. Radius - Updated to use Quark specification
const radiusTokens = {
  'radius/none': 0,
  'radius/xxs': 4,
  'radius/xs': 4,
  'radius/sm': 8,
  'radius/md': 12,
  'radius/lg': 16,
  'radius/xl': 24,
  'radius/xxl': 32,
  'radius/full': 9999
};

// --- Helper Scripts (Embedded) ---

/**
 * Creates a variable collection with modes.
 */
async function createVariableCollection(name, modeNames, runId) {
  if (!modeNames || modeNames.length === 0) {
    throw new Error('createVariableCollection: modeNames must have at least one entry.');
  }

  const collection = figma.variables.createVariableCollection(name);
  collection.setPluginData('dsb_key', `collection/${name}`);
  if (runId) {
    collection.setPluginData('dsb_run_id', runId);
  }

  const modeIds = {};
  const defaultMode = collection.modes[0];
  collection.renameMode(defaultMode.modeId, modeNames[0]);
  modeIds[modeNames[0]] = defaultMode.modeId;

  for (let i = 1; i < modeNames.length; i++) {
    const newModeId = collection.addMode(modeNames[i]);
    modeIds[modeNames[i]] = newModeId;
  }

  return { collection, modeIds };
}

/**
 * Creates variables from a token map.
 */
async function createVariables(collection, tokens, modeId, runId) {
  const createdVariables = {};

  for (const [name, value] of Object.entries(tokens)) {
    // Check if variable already exists
    const existingVars = await figma.variables.getLocalVariablesAsync();
    const existing = existingVars.find(v => v.name === name && v.variableCollectionId === collection.id);

    if (existing) {
      createdVariables[name] = existing;
      continue;
    }

    const variable = figma.variables.createVariable(name, collection, 'FLOAT'); // Default type, will be overridden if color
    if (typeof value === 'string' && value.startsWith('#')) {
      variable.setValueForMode(modeId, { r: parseInt(value.slice(1, 3), 16) / 255, g: parseInt(value.slice(3, 5), 16) / 255, b: parseInt(value.slice(5, 7), 16) / 255 });
      variable.scopes = ['FRAME_FILL', 'SHAPE_FILL'];
    } else {
      variable.setValueForMode(modeId, value);
      if (name.includes('spacing')) variable.scopes = ['GAP'];
      if (name.includes('radius')) variable.scopes = ['CORNER_RADIUS'];
    }

    variable.setPluginData('dsb_run_id', runId);
    createdVariables[name] = variable;
  }

  return createdVariables;
}

/**
 * Creates semantic variables (aliases).
 */
async function createSemanticVariables(collection, tokens, modeId, primitiveVars, runId) {
  const createdVariables = {};

  for (const [name, aliasName] of Object.entries(tokens)) {
    const primitiveVar = primitiveVars[aliasName];
    if (!primitiveVar) {
      console.warn(`Primitive variable not found for alias: ${aliasName}`);
      continue;
    }

    // Check if variable already exists
    const existingVars = await figma.variables.getLocalVariablesAsync();
    const existing = existingVars.find(v => v.name === name && v.variableCollectionId === collection.id);

    if (existing) {
      createdVariables[name] = existing;
      continue;
    }

    const variable = figma.variables.createVariable(name, collection, 'COLOR');
    variable.setValueForMode(modeId, { type: 'VARIABLE_ALIAS', id: primitiveVar.id });

    // Set scopes based on name
    if (name.includes('bg')) variable.scopes = ['FRAME_FILL', 'SHAPE_FILL'];
    if (name.includes('text')) variable.scopes = ['TEXT_FILL'];
    if (name.includes('border')) variable.scopes = ['STROKE_COLOR'];

    variable.setPluginData('dsb_run_id', runId);
    createdVariables[name] = variable;
  }

  return createdVariables;
}

/**
 * Sets code syntax for all variables in a collection.
 */
async function setCodeSyntax(collection, variables, syntaxPrefix) {
  for (const varName in variables) {
    const variable = variables[varName];
    const cssVarName = varName.replace(/\//g, '-').toLowerCase();
    variable.setVariableCodeSyntax('WEB', `var(--${cssVarName})`);
    // Android/iOS typically don't use var() wrapper, just the name
    variable.setVariableCodeSyntax('ANDROID', cssVarName);
    variable.setVariableCodeSyntax('IOS', cssVarName);
  }
}

/**
 * Creates a page skeleton.
 */
async function createPageSkeleton() {
  const pages = [];
  const pageNames = [
    'Cover',
    'Getting Started',
    'Foundations',
    '---',
    'Components',
    '---',
    'Utilities'
  ];

  for (const name of pageNames) {
    const page = figma.createPage();
    page.name = name;
    page.setPluginData('dsb_run_id', RUN_ID);
    page.setPluginData('dsb_key', `page/${name}`);
    pages.push(page);
  }

  return pages;
}

/**
 * Creates foundations documentation (Color swatches).
 */
async function createFoundationsDocs(colorVars) {
  // Switch to Foundations page
  const foundationsPage = figma.root.children.find(p => p.name === 'Foundations');
  if (!foundationsPage) return;

  await figma.setCurrentPageAsync(foundationsPage);

  let yOffset = 100;

  // Create Color Swatches Section
  const title = figma.createText();
  await figma.loadFontAsync({ family: 'Inter', style: 'Semi Bold' });
  title.fontName = { family: 'Inter', style: 'Semi Bold' };
  title.fontSize = 24;
  title.characters = 'Colors';
  title.x = 100;
  title.y = yOffset;
  foundationsPage.appendChild(title);
  yOffset += 60;

  // Create swatches for each semantic color
  for (const [name, variable] of Object.entries(colorVars)) {
    const frame = figma.createFrame();
    frame.name = name;
    frame.x = 100;
    frame.y = yOffset;
    frame.resize(200, 60);
    frame.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }]; // White background for visibility

    // Color preview
    const rect = figma.createRectangle();
    rect.resize(40, 40);
    rect.fills = [{ type: 'SOLID', color: { r: 0.9, g: 0.9, b: 0.9 } }]; // Placeholder color
    // Bind variable
    const paint = rect.fills[0];
    rect.fills = [figma.variables.setBoundVariableForPaint(paint, 'color', variable)];
    frame.appendChild(rect);

    // Label
    const label = figma.createText();
    await figma.loadFontAsync({ family: 'Inter', style: 'Regular' });
    label.fontName = { family: 'Inter', style: 'Regular' };
    label.fontSize = 14;
    label.characters = name;
    label.x = 50;
    label.y = 15;
    frame.appendChild(label);

    foundationsPage.appendChild(frame);
    yOffset += 80;
  }
}

// --- Main Execution ---

async function main() {
  const results = {
    createdCollections: [],
    createdVariables: [],
    createdPages: [],
    errors: []
  };

  try {
    // 1. Create Variable Collections
    // Primitives (1 mode: Value)
    const { collection: primitivesColl, modeIds: primitivesModes } = await createVariableCollection('Primitives', ['Value'], RUN_ID);
    results.createdCollections.push(primitivesColl.id);

    // Colors (2 modes: Light, Dark)
    const { collection: colorsColl, modeIds: colorsModes } = await createVariableCollection('Color', ['Light', 'Dark'], RUN_ID);
    results.createdCollections.push(colorsColl.id);

    // Spacing (1 mode: Value)
    const { collection: spacingColl, modeIds: spacingModes } = await createVariableCollection('Spacing', ['Value'], RUN_ID);
    results.createdCollections.push(spacingColl.id);

    // Radius (1 mode: Value)
    const { collection: radiusColl, modeIds: radiusModes } = await createVariableCollection('Radius', ['Value'], RUN_ID);
    results.createdCollections.push(radiusColl.id);

    // 2. Create Primitive Variables
    const primitiveVars = await createVariables(primitivesColl, primitiveColors, primitivesModes['Value'], RUN_ID);
    results.createdVariables.push(...Object.keys(primitiveVars));

    // 3. Create Semantic Variables (Light Mode only for now)
    const colorVars = await createSemanticVariables(colorsColl, semanticColorsLight, colorsModes['Light'], primitiveVars, RUN_ID);
    results.createdVariables.push(...Object.keys(colorVars));

    const spacingVars = await createVariables(spacingColl, spacingTokens, spacingModes['Value'], RUN_ID);
    results.createdVariables.push(...Object.keys(spacingVars));

    const radiusVars = await createVariables(radiusColl, radiusTokens, radiusModes['Value'], RUN_ID);
    results.createdVariables.push(...Object.keys(radiusVars));

    // 4. Set Code Syntax
    await setCodeSyntax(primitivesColl, primitiveVars, '');
    await setCodeSyntax(colorsColl, colorVars, '');
    await setCodeSyntax(spacingColl, spacingVars, '');
    await setCodeSyntax(radiusColl, radiusVars, '');

    // 5. Create Page Skeleton
    const pages = await createPageSkeleton();
    results.createdPages = pages.map(p => p.id);

    // 6. Create Foundations Documentation
    await createFoundationsDocs(colorVars);

    return results;

  } catch (error) {
    console.error(error);
    results.errors.push(error.message);
    return results;
  }
}

return main();
