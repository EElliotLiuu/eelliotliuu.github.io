# 未定稿

整理笔记、随笔和感想的个人博客，分类暂定为「学习、生活、美食、旅行」。每篇文章独立保存为一个 Markdown 文件。

## 上传一篇文章

1. 下载或复制 [文章模板](templates/article.md)，填写标题、分类和正文。
2. 将文件命名为 `YYYY-MM-DD-unique-name.md`，例如 `2026-12-11-my-first-note.md`。
3. 在 GitHub 仓库打开 `_posts` 文件夹，选择 **Add file → Upload files**，上传文件并提交到 `main` 分支。

GitHub Pages 会自动构建。构建成功后，首页和对应分类会出现新文章，按日期从新到旧排列。每次上传只需要这一个 Markdown 文件。

## 文件怎么写

文件开头保留两行 `---` 之间的文章信息，下面直接写 Markdown 正文：

```markdown
---
title: "这篇记录的标题"
category: "学习"
summary: "可选的一句话摘要。"
---

这里写正文，可以从一个段落开始。

## 一个小标题

- 第一条笔记
- 第二条笔记

[一个链接](https://example.com)
```

- `title` 必填，填写带引号的标题。
- `category` 必填，使用「学习」「生活」「美食」「旅行」中的一个。
- `summary` 可选，不需要时删除这一行。
- 日期取自文件名，使用 `YYYY-MM-DD` 格式；文件名后半部分使用唯一名称，发布后尽量保持不变，以保持文章链接稳定。

正文支持 Markdown 标题、段落、列表、链接、代码块和图片。代码块用三枚反引号包围，可在开头注明语言，例如 `python`。图片可使用 `![图片说明](/assets/images/photo.jpg)`；对应图片需另行上传到仓库的 `assets/images` 目录，也可以使用已有图片的完整网址。

## 编辑、删除和整理

- 修改文章：编辑 `_posts` 中对应的文件，提交后等待自动构建。
- 删除文章：删除对应文件并提交，列表会随构建更新。
- 替换示例：现有五篇为排版示例，可逐篇替换或删除。示例带有 `sample: true` 标记，改成自己的文章时去掉这一行即可。
- 调整分类：分类名称和顺序在 `_config.yml` 的 `note_categories` 中维护，同时更新文章的 `category`。

## 其他文件

- `templates/article.md`：可复制的文章模板，不会发布为文章。
- `_layouts`：文章页面使用的布局。
- `blog.js`、`style.css`：页面交互与样式。
- `posts.json`：文章索引模板，发布时自动汇总文章，添加文章时无需编辑。

## 本地预览（可选）

网站使用 GitHub Pages 自带的 Jekyll，保留现有 `main` 分支根目录发布设置即可。直接在 GitHub 上传文章不需要本地安装工具。

已安装 Jekyll 时，在仓库目录运行 `jekyll serve`，再打开终端显示的本地网址。普通静态服务器不会处理 Jekyll 模板。环境准备可参考 [Jekyll 官方文档](https://jekyllrb.com/docs/)。
