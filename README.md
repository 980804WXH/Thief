<p align="center">
  <a href="https://thief.im/" target="_blank">
    <img width="200" src="images/thief.png">
  </a>
</p>

<h1 align="center">Thief </h1>
<p align="center">一款真正的创新摸鱼神器</p>

## 什么是 Thief

> 免责声明：本产品禁止用于非法用途，一切违法行为与作者无关。

**`Thief`** 是一款基于 **`Electron`** 开发的跨平台多功能(`真正创新的`)摸鱼软件，为了上班族打造的`上班必备神器`，使用此软件可以让上班`倍感轻松`，远离 **`ICU`**。


- **多功能** 不仅仅支持 **`小说摸鱼`** ，还支持 **`股票`**、**`网页`**、**`视频`**、**`直播`**、**`PDF`** 等摸鱼模式
- **隐蔽性** 每种摸鱼模式都提供了不同的摸鱼**`技巧`**，可以很隐秘地进行摸鱼
- **跨平台** 支持 **`Win`** + **`Mac`** + **`Linux`** , 不管你用什么系统，**`Thief`** 都让你无缝隙摸鱼


## VScode

**Thief** 为用户提供 **`Vscode`** 版本，具体请看 https://github.com/cteamx/Thief-Book-VSCode


## 版本区别


- **MAC** **`小说`**、**`股票`** 支持 **桌面模式** + **任务栏模式** + **TouchBar 模式**
- **WIN / Linux**  **`小说`**、**`股票`** 只有 **桌面模式**
- 其他摸鱼模式无区别


## Apple Silicon（arm64）构建

原版 4.0.0 基于 Electron 8（仅 `darwin-x64`），本分支对构建工具链做了适配，业务代码与 `process.platform === 'darwin'` 判断无需改动：

- Electron 28 + electron-builder 24，新增 `build:mac:arm64` 与 `build:mac:universal` 产出原生 arm64 包
- `node-sass` 替换为 Dart Sass（`sass` + `sass-loader@10`），移除 `sass-loader?indentedSyntax` 旧写法
- `remote` 迁移到 `@electron/remote`，主进程初始化并对每个窗口 `enable(webContents)`；窗口显式 `contextIsolation: false`
- webpack 4 在现代 Node 上需 `NODE_OPTIONS=--openssl-legacy-provider`，已内置于 mac 构建脚本

```sh
npm install
npm run build:mac:arm64      # 或 npm run build:mac:universal
```

CI 见 `.github/workflows/build-mac-arm64.yml`，在 macos-15 runner 上构建并用 `lipo -archs` 校验产物架构。

## 联系我


**E-mail:** **sanjinhub#gmail.com**


## 开源贡献


<table>
    <tr>
        <td align="center"><a target="_bank" href="https://github.com/sanjinhub">
                <img src="https://avatars1.githubusercontent.com/u/53846155?s=460&v=4" width="100px;" height="100px;" alt="" />
                <div><sub><b>SanJin</b></sub>
                    <div>
            </a></td>
    </tr>
</table>
