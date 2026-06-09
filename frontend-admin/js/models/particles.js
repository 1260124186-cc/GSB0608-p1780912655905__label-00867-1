/**
 * 粒子模型生成器
 * 生成各种形状的粒子位置数据
 */

const ParticleModels = {
    /**
     * 生成爱心形状
     * @param {number} count - 粒子数量
     * @returns {Float32Array} 位置数组
     */
    heart(count) {
        const positions = new Float32Array(count * 3);

        for (let i = 0; i < count; i++) {
            const t = Math.random() * Math.PI * 2;
            const r = Math.random() * 0.5 + 0.5;

            // 心形参数方程
            const x = 16 * Math.pow(Math.sin(t), 3);
            const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
            const z = (Math.random() - 0.5) * 5;

            positions[i * 3] = x * 0.1 * r;
            positions[i * 3 + 1] = y * 0.1 * r;
            positions[i * 3 + 2] = z * 0.1;
        }

        return positions;
    },

    /**
     * 生成花朵形状
     * @param {number} count - 粒子数量
     * @returns {Float32Array} 位置数组
     */
    flower(count) {
        const positions = new Float32Array(count * 3);
        const petals = 5;

        for (let i = 0; i < count; i++) {
            const t = Math.random() * Math.PI * 2;
            const r = Math.random();

            // 花瓣形状
            const petalR = Math.cos(petals * t) * 0.5 + 1;
            const radius = r * petalR * 2;

            positions[i * 3] = Math.cos(t) * radius;
            positions[i * 3 + 1] = Math.sin(t) * radius;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 0.5;
        }

        return positions;
    },

    /**
     * 生成土星形状
     * @param {number} count - 粒子数量
     * @returns {Float32Array} 位置数组
     */
    saturn(count) {
        const positions = new Float32Array(count * 3);
        const sphereCount = Math.floor(count * 0.6);
        const ringCount = count - sphereCount;

        // 球体部分
        for (let i = 0; i < sphereCount; i++) {
            const phi = Math.acos(2 * Math.random() - 1);
            const theta = Math.random() * Math.PI * 2;
            const r = Math.random() * 0.8 + 0.2;

            positions[i * 3] = Math.sin(phi) * Math.cos(theta) * r;
            positions[i * 3 + 1] = Math.sin(phi) * Math.sin(theta) * r;
            positions[i * 3 + 2] = Math.cos(phi) * r;
        }

        // 光环部分
        for (let i = sphereCount; i < count; i++) {
            const theta = Math.random() * Math.PI * 2;
            const r = 1.5 + Math.random() * 0.8;

            positions[i * 3] = Math.cos(theta) * r;
            positions[i * 3 + 1] = (Math.random() - 0.5) * 0.1;
            positions[i * 3 + 2] = Math.sin(theta) * r;
        }

        return positions;
    },

    /**
     * 生成佛像形状（简化的打坐姿势）
     * @param {number} count - 粒子数量
     * @returns {Float32Array} 位置数组
     */
    buddha(count) {
        const positions = new Float32Array(count * 3);

        for (let i = 0; i < count; i++) {
            const section = Math.random();
            let x, y, z;

            if (section < 0.3) {
                // 头部（球形）
                const phi = Math.acos(2 * Math.random() - 1);
                const theta = Math.random() * Math.PI * 2;
                const r = Math.random() * 0.4;
                x = Math.sin(phi) * Math.cos(theta) * r;
                y = 1.5 + Math.sin(phi) * Math.sin(theta) * r;
                z = Math.cos(phi) * r;
            } else if (section < 0.6) {
                // 身体（椭圆形）
                const phi = Math.acos(2 * Math.random() - 1);
                const theta = Math.random() * Math.PI * 2;
                const r = Math.random();
                x = Math.sin(phi) * Math.cos(theta) * r * 0.6;
                y = 0.5 + Math.sin(phi) * Math.sin(theta) * r * 0.8;
                z = Math.cos(phi) * r * 0.4;
            } else {
                // 底座（扁平圆形）
                const theta = Math.random() * Math.PI * 2;
                const r = Math.random() * 1.2;
                x = Math.cos(theta) * r;
                y = -0.3 + (Math.random() - 0.5) * 0.2;
                z = Math.sin(theta) * r * 0.5;
            }

            positions[i * 3] = x;
            positions[i * 3 + 1] = y;
            positions[i * 3 + 2] = z;
        }

        return positions;
    },

    /**
     * 生成烟花形状
     * @param {number} count - 粒子数量
     * @returns {Float32Array} 位置数组
     */
    firework(count) {
        const positions = new Float32Array(count * 3);
        const bursts = 5;
        const particlesPerBurst = Math.floor(count / bursts);

        for (let b = 0; b < bursts; b++) {
            const centerX = (Math.random() - 0.5) * 3;
            const centerY = (Math.random() - 0.5) * 2 + 1;
            const centerZ = (Math.random() - 0.5) * 2;

            for (let i = 0; i < particlesPerBurst; i++) {
                const idx = b * particlesPerBurst + i;
                if (idx >= count) break;

                const phi = Math.acos(2 * Math.random() - 1);
                const theta = Math.random() * Math.PI * 2;
                const r = Math.random() * 0.8;

                positions[idx * 3] = centerX + Math.sin(phi) * Math.cos(theta) * r;
                positions[idx * 3 + 1] = centerY + Math.sin(phi) * Math.sin(theta) * r;
                positions[idx * 3 + 2] = centerZ + Math.cos(phi) * r;
            }
        }

        return positions;
    },

    /**
     * 生成星星形状
     * @param {number} count - 粒子数量
     * @returns {Float32Array} 位置数组
     */
    star(count) {
        const positions = new Float32Array(count * 3);
        const points = 5;

        for (let i = 0; i < count; i++) {
            const t = Math.random() * Math.PI * 2;
            const r = Math.random();

            // 五角星形状
            const angle = Math.floor(t / (Math.PI * 2 / points)) * (Math.PI * 2 / points);
            const nextAngle = angle + Math.PI * 2 / points;
            const innerAngle = angle + Math.PI / points;

            const outerR = 2;
            const innerR = 0.8;

            const blend = Math.random();
            let x, y;

            if (blend < 0.5) {
                // 外点到内点
                const t2 = blend * 2;
                x = Math.cos(angle) * outerR * (1 - t2) + Math.cos(innerAngle) * innerR * t2;
                y = Math.sin(angle) * outerR * (1 - t2) + Math.sin(innerAngle) * innerR * t2;
            } else {
                // 内点到下一个外点
                const t2 = (blend - 0.5) * 2;
                x = Math.cos(innerAngle) * innerR * (1 - t2) + Math.cos(nextAngle) * outerR * t2;
                y = Math.sin(innerAngle) * innerR * (1 - t2) + Math.sin(nextAngle) * outerR * t2;
            }

            // 添加一些随机偏移
            x += (Math.random() - 0.5) * 0.3;
            y += (Math.random() - 0.5) * 0.3;

            positions[i * 3] = x * r;
            positions[i * 3 + 1] = y * r;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 0.3;
        }

        return positions;
    },

    /**
     * 获取模型位置数据
     * @param {string} modelName - 模型名称
     * @param {number} count - 粒子数量
     * @returns {Float32Array} 位置数组
     */
    getPositions(modelName, count) {
        const generator = this[modelName];
        if (typeof generator === 'function') {
            return generator(count);
        }
        console.warn(`Unknown model: ${modelName}, using heart as default`);
        return this.heart(count);
    }
};
