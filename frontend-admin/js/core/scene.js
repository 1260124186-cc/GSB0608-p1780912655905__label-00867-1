/**
 * Three.js 场景管理模块
 * 负责创建和管理 3D 场景、粒子系统
 */

const SceneManager = {
    scene: null,
    camera: null,
    renderer: null,
    particles: null,
    particleGeometry: null,
    particleMaterial: null,

    // 配置
    config: {
        particleCount: 5000,
        particleSize: 3,
        particleColor: 0xff6b6b,
        currentModel: 'heart',
        scale: 1,
        targetScale: 1
    },

    // 原始位置（用于动画）
    originalPositions: null,
    targetPositions: null,

    /**
     * 初始化场景
     * @param {HTMLElement} container - 画布容器
     */
    init(container) {
        // 创建场景
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x0a1628);

        // 创建相机
        const aspect = window.innerWidth / window.innerHeight;
        this.camera = new THREE.PerspectiveCamera(75, aspect, 0.1, 1000);
        this.camera.position.z = 5;

        // 创建渲染器
        this.renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true
        });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        container.appendChild(this.renderer.domElement);

        // 创建粒子系统
        this.createParticles();

        // 监听窗口大小变化
        window.addEventListener('resize', () => this.onResize());

        // 开始动画循环
        this.animate();
    },

    /**
     * 创建粒子系统
     */
    createParticles() {
        // 移除旧的粒子系统
        if (this.particles) {
            this.scene.remove(this.particles);
            this.particleGeometry.dispose();
            this.particleMaterial.dispose();
        }

        // 创建几何体
        this.particleGeometry = new THREE.BufferGeometry();

        // 获取模型位置
        const positions = ParticleModels.getPositions(
            this.config.currentModel,
            this.config.particleCount
        );

        // 存储原始位置
        this.originalPositions = new Float32Array(positions);
        this.targetPositions = new Float32Array(positions);

        this.particleGeometry.setAttribute(
            'position',
            new THREE.BufferAttribute(positions, 3)
        );

        // 创建材质
        this.particleMaterial = new THREE.PointsMaterial({
            color: this.config.particleColor,
            size: this.config.particleSize * 0.01,
            transparent: true,
            opacity: 0.8,
            blending: THREE.AdditiveBlending,
            sizeAttenuation: true
        });

        // 创建粒子系统
        this.particles = new THREE.Points(this.particleGeometry, this.particleMaterial);
        this.scene.add(this.particles);
    },

    /**
     * 更新粒子模型
     * @param {string} modelName - 模型名称
     */
    setModel(modelName) {
        this.config.currentModel = modelName;

        // 获取新的目标位置
        this.targetPositions = ParticleModels.getPositions(
            modelName,
            this.config.particleCount
        );

        // 存储为原始位置
        this.originalPositions = new Float32Array(this.targetPositions);
    },

    /**
     * 设置粒子颜色
     * @param {string|number} color - 颜色值
     */
    setColor(color) {
        if (typeof color === 'string') {
            color = parseInt(color.replace('#', ''), 16);
        }
        this.config.particleColor = color;
        if (this.particleMaterial) {
            this.particleMaterial.color.setHex(color);
        }
    },

    /**
     * 设置缩放比例（手势控制）
     * @param {number} scale - 缩放比例
     */
    setScale(scale) {
        this.config.targetScale = Math.max(0.3, Math.min(3, scale));
    },

    /**
     * 窗口大小变化处理
     */
    onResize() {
        const width = window.innerWidth;
        const height = window.innerHeight;

        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(width, height);
    },

    /**
     * 动画循环
     */
    animate() {
        requestAnimationFrame(() => this.animate());

        // 平滑缩放过渡
        this.config.scale += (this.config.targetScale - this.config.scale) * 0.1;

        // 更新粒子位置（缩放与扩散）
        if (this.particles && this.particleGeometry) {
            const positions = this.particleGeometry.attributes.position.array;
            const count = positions.length / 3;

            for (let i = 0; i < count; i++) {
                const i3 = i * 3;

                // 平滑过渡到目标位置
                const targetX = this.targetPositions[i3] * this.config.scale;
                const targetY = this.targetPositions[i3 + 1] * this.config.scale;
                const targetZ = this.targetPositions[i3 + 2] * this.config.scale;

                positions[i3] += (targetX - positions[i3]) * 0.05;
                positions[i3 + 1] += (targetY - positions[i3 + 1]) * 0.05;
                positions[i3 + 2] += (targetZ - positions[i3 + 2]) * 0.05;
            }

            this.particleGeometry.attributes.position.needsUpdate = true;
        }

        this.renderer.render(this.scene, this.camera);
    }
};
