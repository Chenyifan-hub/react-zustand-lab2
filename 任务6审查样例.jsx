import { useEffect, useState } from 'react'

export default function BlogReviewSample({ posts }) {
  const [query, setQuery] = useState('')
  const [showEditor, setShowEditor] = useState(false)

  if (showEditor) {
    const [draft, setDraft] = useState('')
    return (
      <section>
        <label>标题草稿 <input value={draft} onChange={(event) => setDraft(event.target.value)} /></label>
        <button onClick={() => setShowEditor(false)}>返回列表</button>
      </section>
    )
  }

  const [visiblePosts, setVisiblePosts] = useState(posts)

  useEffect(() => {
    setVisiblePosts(posts.filter((post) => post.title.includes(query)))
  }, [posts, query])

  useEffect(() => {
    const report = () => console.log('当前搜索词', query)
    window.addEventListener('resize', report)
    return () => window.removeEventListener('resize', report)
  }, [])

  return (
    <main>
      <h1>博客审查样例</h1>
      <label>搜索文章 <input value={query} onChange={(event) => setQuery(event.target.value)} /></label>
      <button onClick={() => setShowEditor(true)}>打开编辑器</button>
      <ul>
        {visiblePosts.map((post) => <li key={post.id}>{post.title}</li>)}
      </ul>
    </main>
  )
}
