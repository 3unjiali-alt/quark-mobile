/**
 * Figma → Token Auto-Sync Script
 *
 * Usage: Paste the code block into use_figma MCP tool.
 * Returns a JSON dump of all variable collections and their values
 * that can be merged into quark-design-tokens.json.
 *
 * Run periodically to catch token drift.
 */

// ---- Copy below into use_figma code parameter ----

const collections = await figma.variables.getLocalVariableCollectionsAsync();

const result = {
  exportedAt: new Date().toISOString(),
  collections: []
};

for (const collection of collections) {
  const colData = {
    name: collection.name,
    id: collection.id,
    modes: collection.modes.map(m => ({ id: m.id, name: m.name })),
    variables: []
  };

  for (const varId of collection.variableIds) {
    const v = figma.variables.getVariableById(varId);
    if (!v) continue;

    const varData = {
      name: v.name,
      id: v.id,
      resolvedType: v.resolvedType,
      scopes: v.scopes,
      valuesByMode: {}
    };

    // Extract values for each mode
    for (const mode of collection.modes) {
      const value = v.valuesByMode[mode.id];
      if (value != null) {
        // Resolve aliases
        if (typeof value === 'object' && value.type === 'VARIABLE_ALIAS') {
          const aliasVar = figma.variables.getVariableById(value.id);
          varData.valuesByMode[mode.name] = {
            alias: true,
            targetId: value.id,
            targetName: aliasVar ? aliasVar.name : 'unknown'
          };
        } else {
          varData.valuesByMode[mode.name] = value;
        }
      }
    }

    colData.variables.push(varData);
  }

  result.collections.push(colData);
}

return result;
