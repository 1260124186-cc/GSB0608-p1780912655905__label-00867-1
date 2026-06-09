/**
 * 控制面板模块
 * 处理用户界面交互
 */

const Controls = {
    elements: {},

    /**
     * 初始化控制面板
     */
    init() {
        this.cacheElements();
        this.bindEvents();
    },

    /**
     * 缓存 DOM 元素
     */
    cacheElements() {
        this.elements = {
            // 面板
            panel: document.getElementById('control-panel'),
            togglePanel: document.getElementById('toggle-panel'),
            miniControls: document.getElementById('mini-controls'),
            expandPanel: document.getElementById('expand-panel'),

            // 模型按钮
            modelBtns: document.querySelectorAll('.model-btn'),

            // 颜色控制
            colorPresets: document.querySelectorAll('.color-preset'),
            colorPicker: document.getElementById('color-picker'),

            // 手势状态
            leftHandStatus: document.getElementById('left-hand-status'),
            rightHandStatus: document.getElementById('right-hand-status'),
            scaleValue: document.getElementById('scale-value'),

            // 操作按钮
            fullscreenBtn: document.getElementById('fullscreen-btn'),
            miniFullscreen: document.getElementById('mini-fullscreen')
        };
    },

    /**
     * 绑定事件
     */
    bindEvents() {
        // 面板切换
        this.elements.togglePanel.addEventListener('click', () => this.togglePanel());
        this.elements.expandPanel.addEventListener('click', () => this.togglePanel());

        // 模型选择
        this.elements.modelBtns.forEach(btn => {
            btn.addEventListener('click', () => this.selectModel(btn));
        });

        // 颜色预设
        this.elements.colorPresets.forEach(preset => {
            preset.addEventListener('click', () => this.selectColorPreset(preset));
        });

        // 颜色选择器
        this.elements.colorPicker.addEventListener('input', (e) => {
            this.setColor(e.target.value);
            this.clearColorPresetActive();
        });

        // 全屏按钮
        this.elements.fullscreenBtn.addEventListener('click', () => this.toggleFullscreen());
        this.elements.miniFullscreen.addEventListener('click', () => this.toggleFullscreen());

        // 键盘快捷键
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));
    },

    /**
     * 切换面板显示
     */
    togglePanel() {
        const isCollapsed = this.elements.panel.classList.toggle('collapsed');
        this.elements.miniControls.classList.toggle('hidden', !isCollapsed);
    },

    /**
     * 选择模型
     * @param {HTMLElement} btn - 按钮元素
     */
    selectModel(btn) {
        // 更新按钮状态
        this.elements.modelBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // 更新场景
        const model = btn.dataset.model;
        SceneManager.setModel(model);
        Toast.success(`已切换到: ${btn.querySelector('.model-name').textContent}`);
    },

    /**
     * 选择颜色预设
     * @param {HTMLElement} preset - 预设按钮
     */
    selectColorPreset(preset) {
        this.clearColorPresetActive();
        preset.classList.add('active');

        const color = preset.dataset.color;
        this.elements.colorPicker.value = color;
        this.setColor(color);
    },

    /**
     * 清除颜色预设激活状态
     */
    clearColorPresetActive() {
        this.elements.colorPresets.forEach(p => p.classList.remove('active'));
    },

    /**
     * 设置颜色
     * @param {string} color - 颜色值
     */
    setColor(color) {
        SceneManager.setColor(color);
    },

    /**
     * 更新手势状态显示
     * @param {Object} state - 手势状态
     */
    updateGestureStatus(state) {
        // 左手状态
        if (state.leftHand) {
            this.elements.leftHandStatus.textContent = `张开 ${Math.round(state.leftOpenness * 100)}%`;
            this.elements.leftHandStatus.classList.add('detected');
        } else {
            this.elements.leftHandStatus.textContent = '未检测';
            this.elements.leftHandStatus.classList.remove('detected');
        }

        // 右手状态
        if (state.rightHand) {
            this.elements.rightHandStatus.textContent = `张开 ${Math.round(state.rightOpenness * 100)}%`;
            this.elements.rightHandStatus.classList.add('detected');
        } else {
            this.elements.rightHandStatus.textContent = '未检测';
            this.elements.rightHandStatus.classList.remove('detected');
        }

        // 缩放值
        const scale = HandDetection.getScale();
        this.elements.scaleValue.textContent = scale.toFixed(2);

        // 更新场景缩放
        SceneManager.setScale(scale);
    },

    /**
     * 切换全屏
     */
    toggleFullscreen() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().then(() => {
                Toast.info('已进入全屏模式');
            }).catch(() => {
                Toast.error('无法进入全屏模式');
            });
        } else {
            document.exitFullscreen().then(() => {
                Toast.info('已退出全屏模式');
            });
        }
    },

    /**
     * 键盘快捷键处理
     * @param {KeyboardEvent} e - 键盘事件
     */
    handleKeyboard(e) {
        // ESC 退出全屏
        if (e.key === 'Escape' && document.fullscreenElement) {
            document.exitFullscreen();
        }

        // F 切换全屏
        if (e.key === 'f' || e.key === 'F') {
            this.toggleFullscreen();
        }
    }
};
