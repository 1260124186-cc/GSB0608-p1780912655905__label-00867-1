/**
 * 手势检测模块
 * 使用 MediaPipe Hands 进行手势识别
 */

const HandDetection = {
    hands: null,
    camera: null,
    videoElement: null,
    canvasElement: null,
    canvasCtx: null,

    // 手势状态
    state: {
        leftHand: null,
        rightHand: null,
        leftOpenness: 0,
        rightOpenness: 0,
        averageOpenness: 0.5
    },

    // 回调函数
    onGestureUpdate: null,

    /**
     * 初始化手势检测
     * @param {HTMLVideoElement} video - 视频元素
     * @param {HTMLCanvasElement} canvas - 画布元素
     */
    async init(video, canvas) {
        this.videoElement = video;
        this.canvasElement = canvas;
        this.canvasCtx = canvas.getContext('2d');

        // 初始化 MediaPipe Hands
        this.hands = new Hands({
            locateFile: (file) => {
                return `https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4.1675469240/${file}`;
            }
        });

        this.hands.setOptions({
            maxNumHands: 2,
            modelComplexity: 1,
            minDetectionConfidence: 0.5,
            minTrackingConfidence: 0.5
        });

        this.hands.onResults((results) => this.onResults(results));

        // 启动摄像头
        await this.startCamera();
    },

    /**
     * 启动摄像头
     */
    async startCamera() {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: {
                    width: 640,
                    height: 480,
                    facingMode: 'user'
                }
            });

            this.videoElement.srcObject = stream;

            // 等待视频加载
            await new Promise((resolve) => {
                this.videoElement.onloadedmetadata = () => {
                    this.canvasElement.width = this.videoElement.videoWidth;
                    this.canvasElement.height = this.videoElement.videoHeight;
                    resolve();
                };
            });

            // 开始检测循环
            this.detectLoop();

            Toast.success('摄像头已启动');
            return true;
        } catch (error) {
            console.error('Camera error:', error);
            Toast.error('无法访问摄像头，请检查权限设置');
            return false;
        }
    },

    /**
     * 检测循环
     */
    async detectLoop() {
        if (this.videoElement.readyState >= 2) {
            await this.hands.send({ image: this.videoElement });
        }
        requestAnimationFrame(() => this.detectLoop());
    },

    /**
     * 处理检测结果
     * @param {Object} results - MediaPipe 检测结果
     */
    onResults(results) {
        // 清空画布
        this.canvasCtx.clearRect(
            0, 0,
            this.canvasElement.width,
            this.canvasElement.height
        );

        // 重置状态
        this.state.leftHand = null;
        this.state.rightHand = null;

        if (results.multiHandLandmarks && results.multiHandedness) {
            for (let i = 0; i < results.multiHandLandmarks.length; i++) {
                const landmarks = results.multiHandLandmarks[i];
                const handedness = results.multiHandedness[i];

                // 绘制手部关键点
                this.drawHand(landmarks);

                // 计算手的张开程度
                const openness = this.calculateOpenness(landmarks);

                // 由于镜像，左右手标签是反的
                if (handedness.label === 'Right') {
                    this.state.leftHand = landmarks;
                    this.state.leftOpenness = openness;
                } else {
                    this.state.rightHand = landmarks;
                    this.state.rightOpenness = openness;
                }
            }
        }

        // 计算平均张开程度
        this.updateAverageOpenness();

        // 触发回调
        if (this.onGestureUpdate) {
            this.onGestureUpdate(this.state);
        }
    },

    /**
     * 绘制手部关键点
     * @param {Array} landmarks - 关键点数组
     */
    drawHand(landmarks) {
        // 绘制连接线
        const connections = [
            [0, 1], [1, 2], [2, 3], [3, 4],     // 拇指
            [0, 5], [5, 6], [6, 7], [7, 8],     // 食指
            [0, 9], [9, 10], [10, 11], [11, 12], // 中指
            [0, 13], [13, 14], [14, 15], [15, 16], // 无名指
            [0, 17], [17, 18], [18, 19], [19, 20], // 小指
            [5, 9], [9, 13], [13, 17]           // 手掌
        ];

        this.canvasCtx.strokeStyle = 'rgba(59, 130, 246, 0.8)';
        this.canvasCtx.lineWidth = 2;

        for (const [start, end] of connections) {
            const startPoint = landmarks[start];
            const endPoint = landmarks[end];

            this.canvasCtx.beginPath();
            this.canvasCtx.moveTo(
                startPoint.x * this.canvasElement.width,
                startPoint.y * this.canvasElement.height
            );
            this.canvasCtx.lineTo(
                endPoint.x * this.canvasElement.width,
                endPoint.y * this.canvasElement.height
            );
            this.canvasCtx.stroke();
        }

        // 绘制关键点
        this.canvasCtx.fillStyle = 'rgba(255, 107, 107, 0.9)';
        for (const point of landmarks) {
            this.canvasCtx.beginPath();
            this.canvasCtx.arc(
                point.x * this.canvasElement.width,
                point.y * this.canvasElement.height,
                4, 0, Math.PI * 2
            );
            this.canvasCtx.fill();
        }
    },

    /**
     * 计算手的张开程度
     * @param {Array} landmarks - 关键点数组
     * @returns {number} 张开程度 (0-1)
     */
    calculateOpenness(landmarks) {
        // 手掌中心（手腕和中指根部的中点）
        const palmCenter = {
            x: (landmarks[0].x + landmarks[9].x) / 2,
            y: (landmarks[0].y + landmarks[9].y) / 2,
            z: (landmarks[0].z + landmarks[9].z) / 2
        };

        // 计算各指尖到手掌中心的距离
        const fingerTips = [4, 8, 12, 16, 20]; // 各指尖索引
        let totalDistance = 0;

        for (const tipIndex of fingerTips) {
            const tip = landmarks[tipIndex];
            const distance = Math.sqrt(
                Math.pow(tip.x - palmCenter.x, 2) +
                Math.pow(tip.y - palmCenter.y, 2) +
                Math.pow(tip.z - palmCenter.z, 2)
            );
            totalDistance += distance;
        }

        // 归一化（经验值）
        const avgDistance = totalDistance / fingerTips.length;
        const openness = Math.min(1, Math.max(0, (avgDistance - 0.1) / 0.2));

        return openness;
    },

    /**
     * 更新平均张开程度
     */
    updateAverageOpenness() {
        if (this.state.leftHand && this.state.rightHand) {
            // 双手：取平均值
            this.state.averageOpenness = (this.state.leftOpenness + this.state.rightOpenness) / 2;
        } else if (this.state.leftHand) {
            this.state.averageOpenness = this.state.leftOpenness;
        } else if (this.state.rightHand) {
            this.state.averageOpenness = this.state.rightOpenness;
        }
        // 如果没有检测到手，保持上一次的值
    },

    /**
     * 获取当前缩放值
     * @returns {number} 缩放值
     */
    getScale() {
        // 将张开程度映射到缩放范围 (0.5 - 2.5)
        return 0.5 + this.state.averageOpenness * 2;
    },

    /**
     * 停止检测
     */
    stop() {
        if (this.videoElement && this.videoElement.srcObject) {
            const tracks = this.videoElement.srcObject.getTracks();
            tracks.forEach(track => track.stop());
        }
    }
};
