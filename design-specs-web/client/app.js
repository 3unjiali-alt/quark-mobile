// 设计规范实时展示应用

class DesignSpecApp {
    constructor() {
        this.ws = null;
        this.specs = {
            'quark-design-tokens': null,
            'quark-component-specs': null,
            'quark-layout-patterns': null,
            'quark-code-mappings': null
        };
        this.connectedTime = null;
        this.updateCount = 0;
        this.updateLog = [];

        this.initializeElements();
        this.bindEvents();
        this.connectWebSocket();
        this.startTimers();
    }

    initializeElements() {
        // 导航元素
        this.navItems = document.querySelectorAll('.nav-item');
        this.tabContents = document.querySelectorAll('.tab-content');

        // 状态元素
        this.connectionStatus = document.getElementById('connection-status');
        this.lastUpdate = document.getElementById('last-update');
        this.specCount = document.getElementById('spec-count');
        this.wsStatus = document.getElementById('ws-status');
        this.lastChange = document.getElementById('last-change');
        this.connectedTimeEl = document.getElementById('connected-time');
        this.updateCountEl = document.getElementById('update-count');
        this.footerUpdateTime = document.getElementById('footer-update-time');

        // 按钮
        this.refreshBtn = document.getElementById('refresh-btn');
        this.clearLogBtn = document.getElementById('clear-log');

        // 内容区域
        this.tokensCount = document.getElementById('tokens-count');
        this.componentsCount = document.getElementById('components-count');
        this.patternsCount = document.getElementById('patterns-count');
        this.mappingsCount = document.getElementById('mappings-count');
        this.updateLog = document.getElementById('log-content');
        this.fileMonitorTable = document.getElementById('file-monitor-table');
        this.updateStream = document.getElementById('update-stream');

        // 规范内容区域
        this.tokensContent = document.getElementById('design-tokens-content');
        this.componentsContent = document.getElementById('components-content');
        this.layoutPatternsContent = document.getElementById('layout-patterns-content');
        this.codeMappingsContent = document.getElementById('code-mappings-content');
    }

    bindEvents() {
        // 导航点击事件
        this.navItems.forEach(item => {
            item.addEventListener('click', () => {
                const tabId = item.dataset.tab;
                this.switchTab(tabId);
            });
        });

        // 刷新按钮
        this.refreshBtn.addEventListener('click', () => {
            this.refreshData();
        });

        // 清空日志按钮
        this.clearLogBtn.addEventListener('click', () => {
            this.clearUpdateLog();
        });

        // 键盘快捷键
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey || e.metaKey) {
                switch (e.key) {
                    case 'r':
                        e.preventDefault();
                        this.refreshData();
                        break;
                    case '1':
                    case '2':
                    case '3':
                    case '4':
                    case '5':
                    case '6':
                        e.preventDefault();
                        const tabIndex = parseInt(e.key) - 1;
                        const tabs = Array.from(this.navItems);
                        if (tabs[tabIndex]) {
                            this.switchTab(tabs[tabIndex].dataset.tab);
                        }
                        break;
                }
            }
        });
    }

    connectWebSocket() {
        const wsUrl = 'ws://localhost:8080';

        this.ws = new WebSocket(wsUrl);
        this.updateConnectionStatus('connecting');

        this.ws.onopen = () => {
            console.log('✅ WebSocket 连接成功');
            this.updateConnectionStatus('connected');
            this.connectedTime = new Date();
            this.updateConnectedTime();
        };

        this.ws.onmessage = (event) => {
            try {
                const data = JSON.parse(event.data);
                this.handleWebSocketMessage(data);
            } catch (error) {
                console.error('❌ 消息解析失败:', error);
            }
        };

        this.ws.onclose = () => {
            console.log('❌ WebSocket 连接断开');
            this.updateConnectionStatus('disconnected');

            // 5秒后尝试重新连接
            setTimeout(() => {
                console.log('🔄 尝试重新连接...');
                this.connectWebSocket();
            }, 5000);
        };

        this.ws.onerror = (error) => {
            console.error('❌ WebSocket 错误:', error);
            this.updateConnectionStatus('error');
        };
    }

    handleWebSocketMessage(data) {
        switch (data.type) {
            case 'INITIAL_DATA':
                console.log('📦 收到初始数据');
                this.specs = data.payload;
                this.renderAllSpecs();
                this.updateOverviewCounts();
                break;

            case 'SPEC_UPDATED':
                console.log('🔄 收到规范更新:', data.payload.fileName);
                this.handleSpecUpdate(data.payload);
                this.addUpdateLog(`文件 ${data.payload.fileName} 已更新`, 'update');
                this.updateCount++;
                this.updateCountEl.textContent = this.updateCount;
                this.updateLastChange();
                break;

            default:
                console.log('📨 未知消息类型:', data.type);
        }
    }

    handleSpecUpdate(payload) {
        const { fileName, data, timestamp } = payload;
        const specName = fileName.replace('.json', '');

        // 更新数据
        this.specs[specName] = data;

        // 更新UI
        switch (specName) {
            case 'quark-design-tokens':
                this.renderDesignTokens();
                this.updateTokenCount();
                break;
            case 'quark-component-specs':
                this.renderComponentSpecs();
                this.updateComponentCount();
                break;
            case 'quark-layout-patterns':
                this.renderLayoutPatterns();
                this.updatePatternCount();
                break;
            case 'quark-code-mappings':
                this.renderCodeMappings();
                this.updateMappingCount();
                break;
        }

        // 更新文件监控表
        this.updateFileMonitor(fileName, timestamp);

        // 添加实时更新流
        this.addUpdateStream(`文件 ${fileName} 已更新`, 'update');
    }

    updateConnectionStatus(status) {
        const statusEl = this.connectionStatus;
        const wsStatusEl = this.wsStatus;

        statusEl.className = 'status-item ' + status;
        wsStatusEl.className = 'status-value ' + status;

        switch (status) {
            case 'connecting':
                statusEl.querySelector('.status-icon').className = 'fas fa-circle status-icon';
                statusEl.querySelector('.status-text').textContent = '连接中...';
                wsStatusEl.textContent = '连接中...';
                break;
            case 'connected':
                statusEl.querySelector('.status-icon').className = 'fas fa-circle status-icon connected';
                statusEl.querySelector('.status-text').textContent = '已连接';
                wsStatusEl.textContent = '已连接';
                break;
            case 'disconnected':
                statusEl.querySelector('.status-icon').className = 'fas fa-circle status-icon disconnected';
                statusEl.querySelector('.status-text').textContent = '连接断开';
                wsStatusEl.textContent = '断开连接';
                break;
            case 'error':
                statusEl.querySelector('.status-icon').className = 'fas fa-circle status-icon error';
                statusEl.querySelector('.status-text').textContent = '连接错误';
                wsStatusEl.textContent = '连接错误';
                break;
        }
    }

    updateLastChange() {
        const now = new Date();
        const timeStr = now.toLocaleTimeString();
        this.lastChange.textContent = timeStr;
        this.footerUpdateTime.textContent = timeStr;
    }

    updateConnectedTime() {
        if (!this.connectedTime) return;

        const now = new Date();
        const diffMs = now - this.connectedTime;
        const diffMins = Math.floor(diffMs / 60000);
        const diffSecs = Math.floor((diffMs % 60000) / 1000);

        this.connectedTimeEl.textContent =
            `${diffMins.toString().padStart(2, '0')}:${diffSecs.toString().padStart(2, '0')}`;
    }

    startTimers() {
        // 更新时间显示
        setInterval(() => {
            const now = new Date();
            const timeStr = now.toLocaleTimeString();
            this.lastUpdate.querySelector('.status-text').textContent = timeStr;

            if (this.connectedTime) {
                this.updateConnectedTime();
            }
        }, 1000);

        // 更新规范文件计数
        setInterval(() => {
            const loadedCount = Object.values(this.specs).filter(spec => spec !== null).length;
            this.specCount.querySelector('.status-text').textContent =
                `${loadedCount} 个规范文件`;
        }, 2000);
    }

    switchTab(tabId) {
        // 更新导航状态
        this.navItems.forEach(item => {
            item.classList.toggle('active', item.dataset.tab === tabId);
        });

        // 显示对应的内容
        this.tabContents.forEach(content => {
            content.classList.toggle('active', content.id === tabId);
        });

        // 延迟加载内容（如果需要）
        setTimeout(() => {
            switch (tabId) {
                case 'design-tokens':
                    if (!this.tokensContent.querySelector('.spec-data')) {
                        this.renderDesignTokens();
                    }
                    break;
                case 'components':
                    if (!this.componentsContent.querySelector('.spec-data')) {
                        this.renderComponentSpecs();
                    }
                    break;
                case 'layout-patterns':
                    if (!this.layoutPatternsContent.querySelector('.spec-data')) {
                        this.renderLayoutPatterns();
                    }
                    break;
                case 'code-mappings':
                    if (!this.codeMappingsContent.querySelector('.spec-data')) {
                        this.renderCodeMappings();
                    }
                    break;
            }
        }, 100);
    }

    refreshData() {
        this.refreshBtn.classList.add('refreshing');

        // 发送刷新请求（如果有对应的API）
        if (this.ws && this.ws.readyState === WebSocket.OPEN) {
            this.ws.send(JSON.stringify({ type: 'REQUEST_REFRESH' }));
        }

        setTimeout(() => {
            this.refreshBtn.classList.remove('refreshing');
            this.addUpdateLog('手动刷新数据', 'info');
        }, 1000);
    }

    addUpdateLog(message, type = 'info') {
        const now = new Date();
        const timeStr = now.toLocaleTimeString();

        const logItem = document.createElement('div');
        logItem.className = `log-item ${type}`;
        logItem.innerHTML = `
            <div class="log-time">${timeStr}</div>
            <div class="log-message">${message}</div>
        `;

        this.updateLog.prepend(logItem);
        this.updateLog.insertBefore(logItem, this.updateLog.firstChild);

        // 限制日志数量
        if (this.updateLog.children.length > 50) {
            this.updateLog.removeChild(this.updateLog.lastChild);
        }

        // 保存到内存
        this.updateLog.push({
            time: timeStr,
            message,
            type
        });
    }

    clearUpdateLog() {
        this.updateLog.innerHTML = '<div class="log-item">日志已清空</div>';
        this.updateLog = [];
    }

    addUpdateStream(message, type = 'info') {
        const now = new Date();
        const timeStr = now.toLocaleTimeString();

        const streamItem = document.createElement('div');
        streamItem.className = `stream-item ${type}`;
        streamItem.innerHTML = `
            <i class="fas fa-${type === 'update' ? 'sync-alt' : 'info-circle'}"></i>
            <span>${timeStr} - ${message}</span>
        `;

        this.updateStream.prepend(streamItem);

        // 限制数量
        if (this.updateStream.children.length > 20) {
            this.updateStream.removeChild(this.updateStream.lastChild);
        }
    }

    updateFileMonitor(fileName, timestamp) {
        // 这里可以实现文件监控表的更新
        // 由于时间关系，先留空
    }

    // 渲染方法
    renderAllSpecs() {
        this.renderDesignTokens();
        this.renderComponentSpecs();
        this.renderLayoutPatterns();
        this.renderCodeMappings();
        this.updateOverviewCounts();
    }

    renderDesignTokens() {
        if (!this.specs['quark-design-tokens']) {
            this.tokensContent.innerHTML = `
                <div class="loading-placeholder">
                    <i class="fas fa-exclamation-triangle"></i>
                    <p>设计令牌数据未加载</p>
                </div>
            `;
            return;
        }

        const tokens = this.specs['quark-design-tokens'];
        let html = '<div class="spec-data">';

        // 颜色系统
        if (tokens.colors) {
            html += `<h3><i class="fas fa-palette"></i> 颜色系统</h3>`;
            html += this.renderColorPalette(tokens.colors);
        }

        // 字体系统
        if (tokens.typography) {
            html += `<h3><i class="fas fa-font"></i> 字体系统</h3>`;
            html += this.renderTypography(tokens.typography);
        }

        // 间距系统
        if (tokens.spacing) {
            html += `<h3><i class="fas fa-arrows-alt-h"></i> 间距系统</h3>`;
            html += this.renderSpacing(tokens.spacing);
        }

        html += '</div>';
        this.tokensContent.innerHTML = html;
    }

    renderColorPalette(colors) {
        let html = '<div class="color-palette">';

        for (const [category, colorGroup] of Object.entries(colors)) {
            html += `<h4>${category}</h4><div class="color-grid">`;

            if (typeof colorGroup === 'object') {
                for (const [name, value] of Object.entries(colorGroup)) {
                    html += `
                        <div class="color-item">
                            <div class="color-swatch" style="background-color: ${value};"></div>
                            <div class="color-info">
                                <div class="token-name">${name}</div>
                                <div class="token-value">${value}</div>
                            </div>
                        </div>
                    `;
                }
            }

            html += '</div>';
        }

        html += '</div>';
        return html;
    }

    renderTypography(typography) {
        let html = '<div class="typography-system">';

        for (const [name, value] of Object.entries(typography)) {
            const fontSize = value.fontSize ? `${value.fontSize}px` : '16px';
            html += `
                <div class="typography-item">
                    <div class="typography-preview" style="font-family: ${value.fontFamily || 'inherit'}; font-size: ${fontSize};">
                        Aa
                    </div>
                    <div class="typography-info">
                        <div class="token-name">${name}</div>
                        <div class="token-value">${JSON.stringify(value)}</div>
                    </div>
                </div>
            `;
        }

        html += '</div>';
        return html;
    }

    renderSpacing(spacing) {
        let html = '<div class="spacing-system">';

        for (const [name, value] of Object.entries(spacing)) {
            html += `
                <div class="spacing-item">
                    <div class="spacing-preview">
                        <div style="width: ${value}px; height: 20px; background-color: var(--primary-500); border-radius: 2px;"></div>
                    </div>
                    <div class="spacing-info">
                        <div class="token-name">${name}</div>
                        <div class="token-value">${value}px</div>
                    </div>
                </div>
            `;
        }

        html += '</div>';
        return html;
    }

    renderComponentSpecs() {
        if (!this.specs['quark-component-specs']) {
            this.componentsContent.innerHTML = `
                <div class="loading-placeholder">
                    <i class="fas fa-exclamation-triangle"></i>
                    <p>组件规范数据未加载</p>
                </div>
            `;
            return;
        }

        const components = this.specs['quark-component-specs'];
        let html = '<div class="spec-data">';

        for (const [name, spec] of Object.entries(components)) {
            html += `
                <div class="component-detail-card">
                    <div class="component-header">
                        <h3><i class="fas fa-cube"></i> ${spec.component || name}</h3>
                        <p class="component-description">${spec.description || '无描述'}</p>
                    </div>

                    ${spec.variants ? `
                    <div class="component-section">
                        <h4><i class="fas fa-layer-group"></i> 变体 (Variants)</h4>
                        <div class="variants-grid">
                            ${Object.entries(spec.variants).map(([variantName, variant]) => `
                                <div class="variant-item">
                                    <div class="variant-name">${variantName}</div>
                                    <div class="variant-values">
                                        ${variant.values ? variant.values.map(v => `<span class="variant-tag">${v}</span>`).join('') : ''}
                                    </div>
                                    <div class="variant-default">默认: ${variant.default || '无'}</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    ` : ''}

                    ${spec.properties ? `
                    <div class="component-section">
                        <h4><i class="fas fa-cogs"></i> 属性 (Properties)</h4>
                        <div class="properties-list">
                            ${Object.entries(spec.properties).map(([propName, prop]) => `
                                <div class="property-item">
                                    <div class="property-name">${propName}</div>
                                    <div class="property-type">${prop.type}</div>
                                    <div class="property-desc">${prop.description || ''}</div>
                                    ${prop.default !== undefined ? `<div class="property-default">默认: ${prop.default}</div>` : ''}
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    ` : ''}

                    ${spec.autoLayout ? `
                    <div class="component-section">
                        <h4><i class="fas fa-th"></i> 自动布局 (AutoLayout)</h4>
                        <div class="autolayout-info">
                            <div class="autolayout-item">
                                <span class="label">方向:</span>
                                <span class="value">${spec.autoLayout.direction || 'N/A'}</span>
                            </div>
                            <div class="autolayout-item">
                                <span class="label">间距:</span>
                                <span class="value">${spec.autoLayout.padding || 'N/A'}</span>
                            </div>
                            <div class="autolayout-item">
                                <span class="label">元素间距:</span>
                                <span class="value">${spec.autoLayout.gap || 'N/A'}</span>
                            </div>
                            <div class="autolayout-item">
                                <span class="label">对齐:</span>
                                <span class="value">${spec.autoLayout.alignment || 'N/A'}</span>
                            </div>
                        </div>
                    </div>
                    ` : ''}
                </div>
            `;
        }

        html += '</div>';
        this.componentsContent.innerHTML = html;
    }

    renderLayoutPatterns() {
        if (!this.specs['quark-layout-patterns']) {
            this.layoutPatternsContent.innerHTML = `
                <div class="loading-placeholder">
                    <i class="fas fa-exclamation-triangle"></i>
                    <p>布局模式数据未加载</p>
                </div>
            `;
            return;
        }

        const patterns = this.specs['quark-layout-patterns'];
        let html = '<div class="spec-data">';
        html += '<p>布局模式数据已加载</p>';
        html += '</div>';
        this.layoutPatternsContent.innerHTML = html;
    }

    renderCodeMappings() {
        if (!this.specs['quark-code-mappings']) {
            this.codeMappingsContent.innerHTML = `
                <div class="loading-placeholder">
                    <i class="fas fa-exclamation-triangle"></i>
                    <p>代码映射数据未加载</p>
                </div>
            `;
            return;
        }

        const mappings = this.specs['quark-code-mappings'];
        let html = '<div class="spec-data">';
        html += '<p>代码映射数据已加载</p>';
        html += '</div>';
        this.codeMappingsContent.innerHTML = html;
    }

    updateOverviewCounts() {
        // 更新概览计数
        if (this.specs['quark-design-tokens']) {
            const colors = this.specs['quark-design-tokens'].colors || {};
            let colorCount = 0;
            for (const group of Object.values(colors)) {
                colorCount += Object.keys(group || {}).length;
            }
            this.tokensCount.textContent = `${colorCount} 种颜色`;
        }

        if (this.specs['quark-component-specs']) {
            const components = this.specs['quark-component-specs'];
            this.componentsCount.textContent = `${Object.keys(components).length} 个组件`;
        }

        if (this.specs['quark-layout-patterns']) {
            const patterns = this.specs['quark-layout-patterns'].layoutPatterns?.commonLayouts || [];
            this.patternsCount.textContent = `${patterns.length} 种布局`;
        }

        if (this.specs['quark-code-mappings']) {
            const mappings = this.specs['quark-code-mappings'].figmaToCode || {};
            let mappingCount = 0;
            for (const group of Object.values(mappings)) {
                mappingCount += Object.keys(group || {}).length;
            }
            this.mappingsCount.textContent = `${mappingCount} 个映射`;
        }
    }

    updateTokenCount() {
        // 更新设计令牌计数
        if (this.specs['quark-design-tokens']) {
            const colors = this.specs['quark-design-tokens'].colors || {};
            let colorCount = 0;
            for (const group of Object.values(colors)) {
                colorCount += Object.keys(group || {}).length;
            }
            this.tokensCount.textContent = `${colorCount} 种颜色`;
        }
    }

    updateComponentCount() {
        if (this.specs['quark-component-specs']) {
            const components = this.specs['quark-component-specs'];
            this.componentsCount.textContent = `${Object.keys(components).length} 个组件`;
        }
    }

    updatePatternCount() {
        if (this.specs['quark-layout-patterns']) {
            const patterns = this.specs['quark-layout-patterns'].layoutPatterns?.commonLayouts || [];
            this.patternsCount.textContent = `${patterns.length} 种布局`;
        }
    }

    updateMappingCount() {
        if (this.specs['quark-code-mappings']) {
            const mappings = this.specs['quark-code-mappings'].figmaToCode || {};
            let mappingCount = 0;
            for (const group of Object.values(mappings)) {
                mappingCount += Object.keys(group || {}).length;
            }
            this.mappingsCount.textContent = `${mappingCount} 个映射`;
        }
    }
}

// 应用初始化
document.addEventListener('DOMContentLoaded', () => {
    window.designSpecApp = new DesignSpecApp();
});