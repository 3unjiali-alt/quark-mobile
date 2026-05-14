/**
 * One-Call Figma Inspection Script
 *
 * Usage: Paste into use_figma, set targetNodeId to the node to inspect.
 * Returns a complete recursive spec: dimensions, padding, gap, fills,
 * strokes, radius, text properties, auto-layout, visibility, opacity —
 * everything needed for 1:1 pixel-perfect code还原.
 *
 * Set `targetNodeId` to your target node before running.
 */

// ---- Copy below into use_figma code parameter ----
// Change this to your target node ID:
const targetNodeId = "329:611";

// ====== Do not modify below ======

function dumpNode(n) {
  const d = {
    id: n.id,
    name: n.name,
    type: n.type,
    width: n.width,
    height: n.height,
    x: n.x,
    y: n.y,
    visible: n.visible,
    opacity: n.opacity,
  };

  // Auto-layout (only FRAME/COMPONENT/INSTANCE have layoutMode)
  if (n.type !== 'TEXT' && n.type !== 'VECTOR' && n.type !== 'ELLIPSE' && n.type !== 'RECTANGLE') {
    try {
      if (n.layoutMode && n.layoutMode !== 'NONE') {
        d.layout = {
          mode: n.layoutMode,
          gap: n.itemSpacing,
          padding: { t: n.paddingTop, b: n.paddingBottom, l: n.paddingLeft, r: n.paddingRight },
          primaryAlign: n.primaryAxisAlignItems,
          counterAlign: n.counterAxisAlignItems,
        };
      }
    } catch(e) {}
  }

  // Fills
  if (n.fills && n.fills.length > 0) {
    d.fills = n.fills.filter(f => f.visible !== false).map(f => {
      const fi = { type: f.type, opacity: f.opacity, blendMode: f.blendMode };
      if (f.type === 'SOLID' && f.color) {
        const c = f.color;
        fi.color = {
          hex: `#${Math.round(c.r*255).toString(16).padStart(2,'0')}${Math.round(c.g*255).toString(16).padStart(2,'0')}${Math.round(c.b*255).toString(16).padStart(2,'0')}`,
          r: c.r, g: c.g, b: c.b
        };
      }
      if (f.boundVariables) fi.boundVars = Object.keys(f.boundVariables);
      return fi;
    });
  }

  // Strokes
  if (n.strokes && n.strokes.length > 0) {
    d.strokes = n.strokes.filter(s => s.visible !== false).map(s => {
      const si = { type: s.type, opacity: s.opacity };
      if (s.type === 'SOLID' && s.color) {
        si.color = `#${Math.round(s.color.r*255).toString(16).padStart(2,'0')}${Math.round(s.color.g*255).toString(16).padStart(2,'0')}${Math.round(s.color.b*255).toString(16).padStart(2,'0')}`;
      }
      return si;
    });
    d.strokeWeight = n.strokeWeight;
  }

  // Radius
  if (n.cornerRadius) d.radius = n.cornerRadius;

  // Effects
  if (n.effects && n.effects.length > 0) {
    d.effects = n.effects.filter(e => e.visible !== false).map(e => ({
      type: e.type,
      radius: e.radius,
      offset: { x: e.offset?.x, y: e.offset?.y },
      color: e.color ? `rgba(${Math.round(e.color.r*255)},${Math.round(e.color.g*255)},${Math.round(e.color.b*255)},${e.color.a})` : null,
      spread: e.spread,
    }));
  }

  // Text
  if (n.type === 'TEXT') {
    d.text = {
      characters: n.characters,
      fontSize: n.fontSize,
      fontName: n.fontName,
      fontWeight: n.fontWeight,
      lineHeight: n.lineHeight,
      letterSpacing: n.letterSpacing,
      textAlign: n.textAlignHorizontal || n.textAlign,
    };
  }

  // Component instance
  if (n.type === 'INSTANCE' || n.type === 'COMPONENT' || n.type === 'COMPONENT_SET') {
    try { d.mainComponentId = n.mainComponentId; } catch(e) {}
    try { d.componentProperties = n.componentProperties; } catch(e) {}
    try { d.variantProperties = n.variantProperties; } catch(e) {}
  }

  // Children
  if (n.children && n.children.length > 0) {
    d.children = n.children.map(c => dumpNode(c));
  }

  return d;
}

// Navigate to target
let targetNode = null;
for (const page of figma.root.children) {
  await figma.setCurrentPageAsync(page);
  const found = page.findOne(n => n.id === targetNodeId);
  if (found) { targetNode = found; break; }
}

if (!targetNode) {
  return { error: `Node ${targetNodeId} not found in any page`, availablePages: figma.root.children.map(p => p.name) };
}

return {
  spec: dumpNode(targetNode),
  summary: {
    totalNodes: (function count(n) { let c = 1; if (n.children) for (const ch of n.children) c += count(ch); return c; })(targetNode),
    nodeTypes: new Set((function types(n, s) { s.add(n.type); if (n.children) for (const ch of n.children) types(ch, s); return s; })(targetNode, new Set())),
  }
};
