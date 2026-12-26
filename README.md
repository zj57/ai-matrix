<p align="center"><a href="https://zj57.github.io/ai-matrix/"><img src="docs/mark.svg" width="72" height="72" alt="AI Matrix"></a></p>

<h1 align="center">AI Matrix · 协作提案</h1>

<p align="center">提案原作者　<a href="https://github.com/zj57"><strong>@zj57</strong></a></p>
<p align="center">六页互动提案，讲清三个 AI 助手如何接力、哪些决定留给自己。</p>
<p align="center">
  <strong><a href="https://zj57.github.io/ai-matrix/">在线体验 ↗</a></strong>
  &nbsp;·&nbsp; <a href="assets/deck.js">交互源码</a>
  &nbsp;·&nbsp; <a href="#本地查看">本地查看</a>
</p>

[![AI Matrix 提案封面。右侧可以选择 Grok Bot、DeepSeek 和 Codex，底部可以翻页或打开学习笔记。](docs/overview.jpg)](https://zj57.github.io/ai-matrix/)

## 三个助手怎么接力？

假设要把课堂笔记做成一页产品原型。先把任务交给 Grok Bot，让它拆出需要核对的课程内容和需要实现的页面。DeepSeek 处理课表与问答，Codex 负责原型和代码，最后由我检查内容，决定是否发布。

| [05 · 协作流程](https://zj57.github.io/ai-matrix/#s5) | [06 · 分工边界](https://zj57.github.io/ai-matrix/#s6) |
| :---: | :---: |
| [![第五页用时间线展示提出需求、分派、执行和回报](docs/workflow.jpg)](https://zj57.github.io/ai-matrix/#s5) | [![第六页列出优先交给助手的工作，以及个人理解、发布确认和账号管理](docs/handoff.jpg)](https://zj57.github.io/ai-matrix/#s6) |

这是一个交互式演示网站。网页负责展示协作方案、切换章节和检索笔记，浏览时不会调用模型、设置提醒或替你发消息。

## 提案目录

[01&nbsp;团队提案](https://zj57.github.io/ai-matrix/#s1) · [02&nbsp;Grok&nbsp;Bot](https://zj57.github.io/ai-matrix/#s2) · [03&nbsp;DeepSeek](https://zj57.github.io/ai-matrix/#s3) · [04&nbsp;Codex](https://zj57.github.io/ai-matrix/#s4) · [05&nbsp;协作流程](https://zj57.github.io/ai-matrix/#s5) · [06&nbsp;分工边界](https://zj57.github.io/ai-matrix/#s6)

- **翻页。** 点击封面的助手头像进入章节，滚动或按方向键翻页。数字键 1–6 直达指定页，Home 和 End 跳到首尾。
- **分享。** 地址栏会记录当前页，复制链接即可分享。只讲一个角色时，可以打开[单页模式](https://zj57.github.io/ai-matrix/?only=s3)。
- **打印。** 在完整提案的「目录」里选择「打印 / PDF」，每个章节单独占一页。

## 学习笔记

打开[笔记目录](https://zj57.github.io/ai-matrix/#notes)，输入 `Dify` 会筛出工作流那一篇。清空输入框可查看全部七篇，按 Esc 返回提案。

| 主题 | 阅读入口 |
| --- | --- |
| 开营课 | [课堂记录](https://zj57.github.io/ai-matrix/doc.html) · [笔记要义](https://zj57.github.io/ai-matrix/notes.html) |
| 机器学习 | [AI 发展史与机器学习基础](https://zj57.github.io/ai-matrix/ml.html) |
| 模型与工作流 | [CNN、RNN、Transformer 与 Dify](https://zj57.github.io/ai-matrix/transformer.html) |
| 提示词 | [提示词工程](https://zj57.github.io/ai-matrix/prompt.html) |
| 数据集 | [二次元口语 SFT 问答数据集](https://zj57.github.io/ai-matrix/sft.html) |
| 产品分析 | [酷我音乐竞品分析](https://zj57.github.io/ai-matrix/kuwo.html) |

## 本地查看

下载并解压仓库，保留 [index.html](index.html) 和 [assets](assets/) 的相对位置。直接用浏览器打开 `index.html` 即可浏览，也可以运行本地静态服务器。

```sh
git clone https://github.com/zj57/ai-matrix.git
cd ai-matrix
python3 -m http.server 8000 --bind 127.0.0.1
```

访问 <http://127.0.0.1:8000/>。页面使用本地头像、字体和纹理，无需安装前端依赖。

<details>
<summary>修改章节、笔记和打印样式</summary>

- [index.html](index.html) 包含六个章节和笔记目录。新增笔记时，在目录里补上文件名和 `data-tags` 搜索词。
- [deck.js](assets/deck.js) 负责翻页、链接定位、单页模式和笔记检索。
- [deck.css](assets/deck.css) 控制配色、移动端排版和打印分页。修改后可以用打印预览检查六页是否完整。

</details>

---

[在线体验 ↗](https://zj57.github.io/ai-matrix/)　·　[更多作品](https://zj57.github.io/#work)　·　[ZJ57](https://github.com/zj57)
