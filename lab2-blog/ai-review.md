# 任务 6 · AI 代码审查

审查输入为资料包根目录的 `任务6审查样例.jsx`，由 Codex 生成，只在任务 6 的隔离试验中使用。下列代码是原始片段。修订 diff、实测输出和截图需要在本人复现后填写。

## 1. 组件职责

原始片段：

```jsx
if (showEditor) {
  const [draft, setDraft] = useState('')
  return (
    <section>
      <label>标题草稿 <input value={draft} onChange={(event) => setDraft(event.target.value)} /></label>
      <button onClick={() => setShowEditor(false)}>返回列表</button>
    </section>
  )
}
```

同一组件同时承担搜索、列表、编辑及窗口日志，虽然未超过 200 行，编辑草稿和搜索列表仍有不同的职责与生命周期。职责拆分是设计原则。 [React 哲学](https://zh-hans.react.dev/learn/thinking-in-react)

复现提示：拆出前后各走一遍「筛选 → 编辑 → 返回」，记录草稿重置和筛选保留行为是否符合自己的设计。

修改前后 diff：[填写]  
实际验证：[填写]

## 2. Hook 调用顺序

原始片段：

```jsx
if (showEditor) {
  const [draft, setDraft] = useState('')
```

条件内调用 `useState`，并在分支中提前返回，导致下面的 Hook 也会被跳过。React 要求 `useState`、`useEffect` 等在组件顶层按稳定顺序调用。 [React Hook 规则](https://zh-hans.react.dev/reference/rules/rules-of-hooks)

复现提示：从列表打开编辑器，实测控制台错误，记录修订后反复切换的行为。

修改前后 diff：[填写]  
实际验证：[填写]

## 3. Effect 依赖与闭包

原始片段：

```jsx
useEffect(() => {
  const report = () => console.log('当前搜索词', query)
  window.addEventListener('resize', report)
  return () => window.removeEventListener('resize', report)
}, [])
```

`query` 参与 Effect 内部逻辑，空依赖数组使监听器继续读取初次渲染的值。清理函数已经存在，检查重点是依赖完整性。 [React Effect 同步](https://zh-hans.react.dev/learn/synchronizing-with-effects)

复现提示：只在列表页操作，输入一个搜索词后缩放窗口，记录实际打印内容，修订后重复并检查是否只挂载一个监听器。

修改前后 diff：[填写]  
实际验证：[填写]

## 4. 状态最小化

原始片段：

```jsx
const [visiblePosts, setVisiblePosts] = useState(posts)

useEffect(() => {
  setVisiblePosts(posts.filter((post) => post.title.includes(query)))
}, [posts, query])
```

过滤结果可由 `posts` 与 `query` 直接算出。这里在提交之后再同步数组，产生额外渲染和两个值短暂不一致的可能。 [React 状态结构](https://zh-hans.react.dev/learn/choosing-the-state-structure)

复现提示：用同一批数据和同一搜索词对照两版，记录列表结果，必要时用 Profiler 查看实际提交次数及测试环境。

修改前后 diff：[填写]  
实际验证：[填写]

## 5. AI 来源与审查留痕

原文件第一行：

```jsx
import { useEffect, useState } from 'react'
```

单看该文件无法判断代码来源。依据指导书第七节，在声明中标出样例来源、辅助范围和自己实际复核的项目。该项检查属于课程提交规范。

验证提示：核对样例能追溯到原文，修改能追溯到 diff，运行结果能追溯到自己的复现记录。填写实际存在的文件名或提交号。

修改前后 diff：[填写]  
实际验证：[填写]
