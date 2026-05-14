import React from 'react';
import { Play } from '../low-code';

/**
 * Play Component Test
 * 用于验证 Play 组件与 Figma 设计的 1:1 还原
 */
export const PlayComponentTest: React.FC = () => {
  return (
    <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 20 }}>
      <h1>Play Component Test</h1>
      <p>Testing the Play component against Figma design specifications (node-id: 76-852)</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div style={{ backgroundColor: 'white', padding: 20, borderRadius: 8, boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <h3>Test Case 1: Play Component (Size S)</h3>
          <Play size="s" time="06:32" />
          <div style={{ backgroundColor: '#f8f8fa', padding: 10, borderRadius: 4, marginTop: 10, fontSize: 12, color: '#62697a' }}>
            <strong>Figma Design Specs:</strong><br />
            - Background: rgba(15, 16, 30, 0.4)<br />
            - Padding: 0 4px<br />
            - Gap: 2px<br />
            - Border Radius: 4px<br />
            - Font: Alibaba Sans Bold, 10px, lineHeight 14px<br />
            - Text Color: #FFFFFF<br />
            - Icon Size: 10x10px (SVG viewBox: 24x24)
          </div>
        </div>

        <div style={{ backgroundColor: 'white', padding: 20, borderRadius: 8, boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <h3>Test Case 2: Play Component (Size M)</h3>
          <Play size="m" time="06:32" />
          <div style={{ backgroundColor: '#f8f8fa', padding: 10, borderRadius: 4, marginTop: 10, fontSize: 12, color: '#62697a' }}>
            <strong>Figma Design Specs:</strong><br />
            - Background: rgba(15, 16, 30, 0.4)<br />
            - Height: 20px<br />
            - Padding: 0 4px<br />
            - Gap: 2px<br />
            - Border Radius: 4px<br />
            - Font: Alibaba Sans Bold, 12px, lineHeight 16px<br />
            - Text Color: #FFFFFF<br />
            - Icon Size: 12x12px (SVG viewBox: 24x24)
          </div>
        </div>

        <div style={{ backgroundColor: 'white', padding: 20, borderRadius: 8, boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <h3>Test Case 3: Play Component without Icon</h3>
          <Play size="s" time="06:32" icon={false} />
          <div style={{ backgroundColor: '#f8f8fa', padding: 10, borderRadius: 4, marginTop: 10, fontSize: 12, color: '#62697a' }}>
            <strong>Figma Design Specs:</strong><br />
            - Same as Test Case 1, but without icon
          </div>
        </div>

        <div style={{ backgroundColor: 'white', padding: 20, borderRadius: 8, boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <h3>Test Case 4: Play Component with Custom Time</h3>
          <Play size="m" time="12:34" />
          <div style={{ backgroundColor: '#f8f8fa', padding: 10, borderRadius: 4, marginTop: 10, fontSize: 12, color: '#62697a' }}>
            <strong>Figma Design Specs:</strong><br />
            - Same as Test Case 2, but with custom time "12:34"
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlayComponentTest;
