/**
 * Tabs Component
 * 基于 Figma 设计规范 — mobile library node 120:11727 (Tab bar / text COMPONENT_SET)
 * Variants: welling=true, type=tab, justifyContent=equal-division (2-5 tabs)
 * Spec: container 327×37 transparent, items equal-width, indicator 8×3 #0D53FF
 * 最后更新: 2026-04-29
 */

import React, { useState, ReactNode, Children, isValidElement } from 'react';

// Figma-verified design tokens (via one-call inspection 2026-04-29)
const t = {
  color: {
    darkest: '#0F101E',
    dark: '#62697A',
    primary: '#0D53FF',
    white: '#FFFFFF',
    line: '#F8F8FA',
  },
  fontSize: 14,
  lineHeight: 22,
  fontWeight: 600,
  fontFamily: 'PingFang SC',
};

// TabPane 组件属性定义
interface TabPaneProps {
  /** 标签页标题 */
  title: string;
  /** 标签页唯一标识 */
  name: string;
  /** 是否禁用 */
  disabled?: boolean;
  /** 子元素 */
  children?: ReactNode;
}

/**
 * TabPane Component
 * 用于 Tabs 组件的标签页内容
 */
export const TabPane: React.FC<TabPaneProps> = ({
  title,
  name,
  disabled = false,
  children,
}) => {
  return (
    <div data-tab-pane={name} data-disabled={disabled}>
      {children}
    </div>
  );
};

// Tabs 组件属性定义
interface TabsProps {
  /** 标签页类型 */
  type?: 'tab';
  /** 是否显示波浪效果 */
  welling?: boolean;
  /** 布局方式 */
  justifyContent?: 'equal-division';
  /** 当前选中的标签页 key */
  activeKey?: string;
  /** 自定义类名 */
  className?: string;
  /** 标签页切换回调 */
  onChange?: (key: string) => void;
  /** 子元素 */
  children?: ReactNode;
}

/**
 * Tabs Component
 * 基于 Figma 设计规范实现
 * 支持 2-5 个标签页的等分布局
 */
export const Tabs: React.FC<TabsProps> = ({
  type = 'tab',
  welling = true,
  justifyContent = 'equal-division',
  activeKey,
  className = '',
  onChange,
  children,
}) => {
  // 从子元素中提取 TabPane
  const tabPanes = Children.toArray(children).filter(
    (child) => isValidElement(child) && child.type === TabPane
  ) as React.ReactElement<TabPaneProps>[];

  // 计算标签页数量 (2-5)
  const num = Math.min(5, Math.max(2, tabPanes.length)) as '2' | '3' | '4' | '5';

  // 获取第一个标签页的 key 作为默认值
  const defaultKey = tabPanes[0]?.props.name || '';
  const [internalActiveKey, setInternalActiveKey] = useState(defaultKey);

  const currentActiveKey = activeKey !== undefined ? activeKey : internalActiveKey;

  const handleTabClick = (key: string, disabled?: boolean) => {
    if (disabled) return;
    if (activeKey === undefined) {
      setInternalActiveKey(key);
    }
    onChange?.(key);
  };

  // 计算每个标签页的宽度百分比
  const tabWidthPercentage = 100 / num;

  return (
    <div
      className={`tabs-component tabs-num-${num} ${className}`}
      data-type={type}
      data-num={num}
      data-justification={justifyContent}
      data-welling={welling}
      data-testid="tabs-component"
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          width: '100%',
          height: '37px',
          borderBottom: `1px solid ${t.color.line}`,
        }}
      >
        {tabPanes.map((tabPane) => {
          const { title, name, disabled } = tabPane.props;
          const isActive = name === currentActiveKey;

          return (
            <div
              key={name}
              onClick={() => handleTabClick(name, disabled)}
              style={{
                flex: `0 0 ${tabWidthPercentage}%`,
                maxWidth: `${tabWidthPercentage}%`,
                height: '36px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                cursor: disabled ? 'not-allowed' : 'pointer',
                opacity: disabled ? 0.5 : 1,
              }}
              data-active={isActive}
              data-disabled={disabled}
            >
              <span
                style={{
                  fontFamily: t.fontFamily,
                  fontSize: t.fontSize,
                  lineHeight: `${t.lineHeight}px`,
                  fontWeight: t.fontWeight,
                  color: isActive ? t.color.darkest : t.color.dark,
                  fontWeight: t.fontWeight,
                }}
              >
                {title}
              </span>
              {welling && isActive && (
                <div
                  style={{
                    width: '8px',
                    height: '3px',
                    backgroundColor: t.color.primary,
                    borderRadius: '2px',
                    marginTop: '11px',
                  }}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// 为向后兼容，保留旧的 API
interface TabItem {
  /** 标签页标题 */
  label: string;
  /** 标签页唯一标识 */
  key: string;
  /** 是否禁用 */
  disabled?: boolean;
}

interface TabsPropsOld {
  /** 标签页数据 */
  tabs: TabItem[];
  /** 当前选中的标签页 key */
  activeKey?: string;
  /** 标签页数量 (2-5)，默认为 5 */
  num?: '2' | '3' | '4' | '5';
  /** 布局方式 */
  justifyContent?: 'equal-division';
  /** 是否显示波浪效果 */
  welling?: boolean;
  /** 自定义类名 */
  className?: string;
  /** 标签页切换回调 */
  onChange?: (key: string) => void;
}

/**
 * Tabs Component (旧版 API)
 * 用于向后兼容
 */
export const TabsOld: React.FC<TabsPropsOld> = ({
  tabs,
  activeKey,
  num = '5',
  justifyContent = 'equal-division',
  welling = true,
  className = '',
  onChange,
}) => {
  const [internalActiveKey, setInternalActiveKey] = useState(
    activeKey || tabs[0]?.key || ''
  );

  const currentActiveKey = activeKey !== undefined ? activeKey : internalActiveKey;

  const handleTabClick = (key: string, disabled?: boolean) => {
    if (disabled) return;
    if (activeKey === undefined) {
      setInternalActiveKey(key);
    }
    onChange?.(key);
  };

  // 计算每个标签页的宽度百分比
  const tabWidthPercentage = 100 / parseInt(num);

  return (
    <div
      className={`tabs-component tabs-num-${num} ${className}`}
      data-num={num}
      data-justification={justifyContent}
      data-welling={welling}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          width: '100%',
          height: '37px',
          borderBottom: `1px solid ${t.color.line}`,
        }}
      >
        {tabs.map((tab) => {
          const isActive = tab.key === currentActiveKey;
          const isDisabled = tab.disabled;

          return (
            <div
              key={tab.key}
              onClick={() => handleTabClick(tab.key, isDisabled)}
              style={{
                flex: `0 0 ${tabWidthPercentage}%`,
                maxWidth: `${tabWidthPercentage}%`,
                height: '36px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: isDisabled ? 'not-allowed' : 'pointer',
                opacity: isDisabled ? 0.5 : 1,
                position: 'relative' as const,
              }}
              data-active={isActive}
              data-disabled={isDisabled}
            >
              <span
                style={{
                  fontFamily: t.fontFamily,
                  fontSize: t.fontSize,
                  lineHeight: `${t.lineHeight}px`,
                  fontWeight: t.fontWeight,
                  color: isActive ? t.color.darkest : t.color.dark,
                }}
              >
                {tab.label}
              </span>
              {welling && isActive && (
                <div
                  style={{
                    width: '8px',
                    height: '3px',
                    backgroundColor: t.color.primary,
                    borderRadius: '2px',
                    marginTop: '11px',
                  }}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// 示例用法
export const TabsExamples: React.FC = () => {
  const [activeKey, setActiveKey] = useState('tab1');

  return (
    <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* 5 个标签页 */}
      <div>
        <h3>5 个标签页</h3>
        <Tabs
          type="tab"
          welling
          justifyContent="equal-division"
          activeKey={activeKey}
          onChange={setActiveKey}
        >
          <TabPane title="标签一" name="tab1" />
          <TabPane title="标签二" name="tab2" />
          <TabPane title="标签三" name="tab3" />
          <TabPane title="标签四" name="tab4" />
          <TabPane title="标签五" name="tab5" />
        </Tabs>
      </div>

      {/* 4 个标签页 */}
      <div>
        <h3>4 个标签页</h3>
        <Tabs
          type="tab"
          welling
          justifyContent="equal-division"
          activeKey={activeKey}
          onChange={setActiveKey}
        >
          <TabPane title="标签一" name="tab1" />
          <TabPane title="标签二" name="tab2" />
          <TabPane title="标签三" name="tab3" />
          <TabPane title="标签四" name="tab4" />
        </Tabs>
      </div>

      {/* 3 个标签页 */}
      <div>
        <h3>3 个标签页</h3>
        <Tabs
          type="tab"
          welling
          justifyContent="equal-division"
          activeKey={activeKey}
          onChange={setActiveKey}
        >
          <TabPane title="标签一" name="tab1" />
          <TabPane title="标签二" name="tab2" />
          <TabPane title="标签三" name="tab3" />
        </Tabs>
      </div>

      {/* 2 个标签页 */}
      <div>
        <h3>2 个标签页</h3>
        <Tabs
          type="tab"
          welling
          justifyContent="equal-division"
          activeKey={activeKey}
          onChange={setActiveKey}
        >
          <TabPane title="标签一" name="tab1" />
          <TabPane title="标签二" name="tab2" />
        </Tabs>
      </div>

      {/* 不带波浪效果 */}
      <div>
        <h3>不带波浪效果</h3>
        <Tabs
          type="tab"
          welling={false}
          justifyContent="equal-division"
          activeKey={activeKey}
          onChange={setActiveKey}
        >
          <TabPane title="标签一" name="tab1" />
          <TabPane title="标签二" name="tab2" />
          <TabPane title="标签三" name="tab3" />
          <TabPane title="标签四" name="tab4" />
          <TabPane title="标签五" name="tab5" />
        </Tabs>
      </div>

      {/* 旧版 API 示例 */}
      <div>
        <h3>旧版 API (向后兼容)</h3>
        <TabsOld
          tabs={[
            { key: 'tab1', label: '标签一' },
            { key: 'tab2', label: '标签二' },
            { key: 'tab3', label: '标签三' },
            { key: 'tab4', label: '标签四' },
            { key: 'tab5', label: '标签五' },
          ]}
          activeKey={activeKey}
          num="5"
          onChange={setActiveKey}
        />
      </div>
    </div>
  );
};

export default Tabs;
export { Tabs, TabPane, TabsOld };
