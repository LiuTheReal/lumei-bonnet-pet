# 噜妹 · 荷叶帽版

粉色泡泡连体衣、奶白荷叶帽、双叶小橘子和 O 形嘴。这是最新版动画噜妹的独立项目包，保留原始无损精灵图。不包含可旋转 3D 模型，也不会自动安装宠物或修改现有设置。

![动作和视线帧总览](previews/Lumei-contact-sheet.png)

## 预览

- 解压后打开根目录的 `preview.html`，可离线选择 9 种动作或 16 个视线方向。
- [动作 GIF](previews/Lumei-9-motion-states.gif) · [动作 MP4](previews/Lumei-9-motion-states.mp4) · [16 向视线 GIF](previews/Lumei-16-directions.gif) · [跳跃预览](previews/Lumei-idle-jump-idle.gif)
- [定妆图](assets/character-design.png) · [透明精灵图](assets/spritesheet-extended.png) · [帧布局](spritesheet.json) · [校验报告](qa/quality.json)

## 素材规格

精灵图为 RGBA PNG，1536 × 2288，共 8 列 × 11 行，每格 192 × 208。前 9 行是待机、向右跑、向左跑、挥手、跳跃、受阻、等待、工作、回顾；后 2 行是从正上方（0°）开始的 16 个顺时针视线方向。共 73 个有效帧，15 个透明空格。行列索引从 0 开始。

## 校验和导出单帧

需要 Python 3 和 Pillow，在项目根目录运行：

```sh
python -m pip install Pillow
python tools/sprites.py
python tools/sprites.py --export frames
```

默认检查原版 PNG 哈希、尺寸和透明帧布局。自行编辑后，可加 `--allow-modified` 跳过原版哈希，只校验格式和布局。单帧导出不改动原始精灵图。

离线预览的帧布局嵌在 `preview.js` 第一行，避免从本地文件发起数据请求；如果修改了 `spritesheet.json` 的布局，须同步更新该行。

## 权利说明

本仓库公开仅供预览，保留所有权利，未附开源许可证。公开可见不代表授予复制、使用、再分发或商用许可。详情见 [NOTICE.md](NOTICE.md)。
