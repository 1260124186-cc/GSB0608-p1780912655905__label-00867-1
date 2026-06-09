# ========================================
# 手势粒子控制系统 Dockerfile
# 支持 ARM64 和 AMD64 架构
# ========================================

# 使用官方 nginx 镜像作为基础镜像（支持多架构）
FROM nginx:alpine

# 设置维护者信息
LABEL maintainer="Gesture Particle System"
LABEL description="Hand gesture controlled particle visualization system"
LABEL version="1.0.0"

# 设置工作目录
WORKDIR /usr/share/nginx/html

# 删除默认的 nginx 静态文件
RUN rm -rf /usr/share/nginx/html/*

# 复制项目文件到 nginx 目录
COPY index.html .
COPY css/ ./css/
COPY js/ ./js/

# 复制自定义 nginx 配置
COPY nginx.conf /etc/nginx/conf.d/default.conf

# 设置文件权限
RUN chmod -R 755 /usr/share/nginx/html

# 暴露端口
EXPOSE 80

# 健康检查
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD wget --no-verbose --tries=1 --spider http://localhost/ || exit 1

# 启动 nginx
CMD ["nginx", "-g", "daemon off;"]
