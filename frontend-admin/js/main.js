/**
 * 主入口文件
 * 初始化应用程序
 */

const App = {
    /**
     * 初始化应用
     */
    async init() {
        console.log('🚀 Initializing Gesture Particle System...');

        // 初始化 Toast
        Toast.init();

        // 初始化 Three.js 场景
        const canvasContainer = document.getElementById('canvas-container');
        SceneManager.init(canvasContainer);

        // 初始化控制面板
        Controls.init();

        // 隐藏加载遮罩
        this.hideLoading();

        // 异步初始化手势检测
        this.initHandDetection();
    },

    /**
     * 异步初始化手势检测
     */
    async initHandDetection() {
        Toast.info('正在启动摄像头...');

        try {
            const video = document.getElementById('video');
            const canvas = document.getElementById('hand-canvas');

            await HandDetection.init(video, canvas);

            HandDetection.onGestureUpdate = (state) => {
                Controls.updateGestureStatus(state);
            };

            Toast.success('手势检测已就绪');
        } catch (error) {
            console.error('Hand detection error:', error);
            Toast.error('摄像头启动失败，请检查权限');
        }
    },

    /**
     * 更新加载文本
     * @param {string} text - 文本内容
     */
    updateLoadingText(text) {
        const loadingText = document.querySelector('.loading-text');
        if (loadingText) {
            loadingText.textContent = text;
        }
    },

    /**
     * 隐藏加载遮罩
     */
    hideLoading() {
        const overlay = document.getElementById('loading-overlay');
        if (overlay) {
            overlay.classList.add('hidden');
        }
    }
};

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});

// 页面卸载时清理
window.addEventListener('beforeunload', () => {
    HandDetection.stop();
});
