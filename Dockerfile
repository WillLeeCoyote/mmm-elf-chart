FROM node:22-bookworm

ENV DEBIAN_FRONTEND=noninteractive \
    DISPLAY=:99

RUN apt-get update && apt-get install -y --no-install-recommends \
    fonts-noto-color-emoji \
    git \
    libasound2 \
    libatk-bridge2.0-0 \
    libatk1.0-0 \
    libatspi2.0-0 \
    libcups2 \
    libdrm2 \
    libgbm1 \
    libgtk-3-0 \
    libnss3 \
    libx11-xcb1 \
    libxcomposite1 \
    libxdamage1 \
    libxfixes3 \
    libxkbcommon0 \
    libxrandr2 \
    novnc \
    openbox \
    websockify \
    x11vnc \
    xvfb \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /opt/MagicMirror

RUN git clone --depth 1 https://github.com/MagicMirrorOrg/MagicMirror.git . \
    && npm install --no-audit --no-fund \
    && mkdir -p modules/MMM-ElfChart

EXPOSE 6080

CMD ["bash", "-lc", "Xvfb :99 -screen 0 1280x800x24 -ac +extension GLX +render -noreset & openbox-session >/tmp/openbox.log 2>&1 & x11vnc -display :99 -forever -shared -nopw -rfbport 5900 >/tmp/x11vnc.log 2>&1 & websockify --web=/usr/share/novnc/ 6080 localhost:5900 >/tmp/websockify.log 2>&1 & sleep 1; exec npm run start:x11 -- --no-sandbox"]
