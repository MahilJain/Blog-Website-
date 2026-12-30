import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowUp, Check, Clock3, Copy, Quote } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import appwriteService from '../appwrite/config'
import { Button, Container } from '../components'
import parse from 'html-react-parser'
import { useSelector } from 'react-redux'
import ImageWithFallback from '../components/ImageWithFallback'
import { demoPosts } from '../data/posts'

const formatDate = (date) =>
    new Intl.DateTimeFormat('en', { month: 'long', day: 'numeric', year: 'numeric' }).format(new Date(date))

function ArticleReadingView({ article, isAuthor, onDelete, isDeleting }) {
    const [progress, setProgress] = useState(0)
    const [copyState, setCopyState] = useState('idle')

    useEffect(() => {
        const updateProgress = () => {
            const scrollable = document.documentElement.scrollHeight - window.innerHeight
            setProgress(scrollable > 0 ? Math.min((window.scrollY / scrollable) * 100, 100) : 0)
        }

        updateProgress()
        window.addEventListener('scroll', updateProgress, { passive: true })
        window.addEventListener('resize', updateProgress)
        return () => {
            window.removeEventListener('scroll', updateProgress)
            window.removeEventListener('resize', updateProgress)
        }
    }, [])

    const copyCode = async (code) => {
        try {
            await navigator.clipboard.writeText(code)
            setCopyState('copied')
        } catch (error) {
            console.error('Unable to copy the code sample', error)
            setCopyState('failed')
        }
        window.setTimeout(() => setCopyState('idle'), 1800)
    }

    const renderCode = (code) => {
        const parts = code.split(/(\b(?:const|return|function|let|var|new|if|else|await|async)\b|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\/\/[^\n]*|\b\d+(?:\.\d+)?\b|=>|[{}()[\].;,=+])/g)
        return parts.map((part, index) => {
            let className = ''
            if (/^(const|return|function|let|var|new|if|else|await|async)$/.test(part)) className = 'syntax-keyword'
            else if (/^(["']).*\1$/.test(part)) className = 'syntax-string'
            else if (part.startsWith('//')) className = 'syntax-comment'
            else if (/^\d/.test(part)) className = 'syntax-number'
            else if (/^(=>|[=+])$/.test(part)) className = 'syntax-operator'
            else if (/^[{}()[\].;,]$/.test(part)) className = 'syntax-punctuation'

            return className
                ? <span className={className} key={`${index}-${part}`}>{part}</span>
                : part
        })
    }

    return (
        <article className="reading-page">
            <div
                className="reading-progress"
                style={{ width: `${progress}%` }}
                role="progressbar"
                aria-label="Article reading progress"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(progress)}
            />
            <div className="reading-topline page-width">
                <Link to="/" className="back-link"><ArrowLeft size={16} /> Back to the journal</Link>
                {isAuthor && (
                    <div className="author-controls">
                        <Link to={`/edit-post/${article.$id}`}>Edit story</Link>
                        <Button onClick={onDelete} disabled={isDeleting}>
                            {isDeleting ? 'Deleting…' : 'Delete'}
                        </Button>
                    </div>
                )}
            </div>

            <header className="article-header reading-width">
                <div className="article-header-meta">
                    <span className="category-label">{article.category}</span>
                    <span>{formatDate(article.date)}</span>
                    <span><Clock3 size={14} /> {article.readTime}</span>
                </div>
                <h1>{article.title}</h1>
                <p className="article-deck">{article.excerpt}</p>
                <div className="author-byline">
                    <img src={article.authorImage} alt="" />
                    <div><strong>{article.author}</strong><span>{article.authorRole}</span></div>
                </div>
            </header>

            <div className="article-cover page-width">
                <ImageWithFallback src={article.image} alt={article.imageAlt} />
            </div>

            <div className="reading-layout page-width">
                <aside className="table-of-contents">
                    <p>In this story</p>
                    <nav aria-label="Table of contents">
                        {article.sections.map((section) => (
                            <a href={`#${section.id}`} key={section.id}>{section.title}</a>
                        ))}
                    </nav>
                </aside>
                <div className="article-body">
                    {article.sections.map((section) => (
                        <section id={section.id} key={section.id} className="article-body-section">
                            <h2>{section.title}</h2>
                            {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                            {section.quote && (
                                <blockquote>
                                    <Quote size={20} aria-hidden="true" />
                                    <p>{section.quote}</p>
                                    <cite>{section.quoteAttribution}</cite>
                                </blockquote>
                            )}
                            {section.code && (
                                <div className="code-block">
                                    <div className="code-block-header">
                                        <span><i /> <i /> <i /> &nbsp; a small reminder.js</span>
                                        <button type="button" onClick={() => copyCode(section.code)}>
                                            {copyState === 'copied' ? <Check size={14} /> : <Copy size={14} />}
                                            {copyState === 'copied'
                                                ? 'Copied'
                                                : copyState === 'failed'
                                                    ? 'Copy failed'
                                                    : 'Copy'}
                                        </button>
                                    </div>
                                    <pre><code>{renderCode(section.code)}</code></pre>
                                </div>
                            )}
                        </section>
                    ))}
                    <div className="article-tags">
                        {article.tags.map((tag) => <span key={tag}>{tag}</span>)}
                    </div>
                    <div className="author-card">
                        <img src={article.authorImage} alt="" />
                        <div>
                            <span>A note from the author</span>
                            <h3>{article.author}</h3>
                            <p>{article.authorRole}. Interested in the little things that make a life feel more considered.</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="reading-footer">
                <Link to="/" className="text-link">More stories for your Sunday <ArrowLeft size={16} /></Link>
                <a href="#top" className="back-to-top" onClick={(event) => {
                    event.preventDefault()
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                }} aria-label="Back to top"><ArrowUp size={17} /></a>
            </div>
            <span id="top" className="sr-only">Top of article</span>
            <span className="sr-only">Reading progress: {Math.round(progress)}%</span>
        </article>
    )
}

export default function Post() {
    const [post, setPost] = useState(null)
    const [loading, setLoading] = useState(true)
    const [isDeleting, setIsDeleting] = useState(false)
    const { id } = useParams()
    const navigate = useNavigate()
    const userData = useSelector((state) => state.auth.userData)
    const demoPost = demoPosts.find((item) => item.$id === id)
    const isAuthor = post && userData ? post.userId === userData.$id : false

    useEffect(() => {
        if (!id) {
            navigate('/')
            return
        }

        if (demoPost) {
            setPost(demoPost)
            setLoading(false)
            return
        }

        let isMounted = true
        appwriteService
            .getPost(id)
            .then((response) => {
                if (isMounted) {
                    if (response) setPost(response)
                    else navigate('/')
                }
            })
            .catch((error) => {
                console.error('Unable to load this article', error)
                if (isMounted) navigate('/')
            })
            .finally(() => {
                if (isMounted) setLoading(false)
            })

        return () => { isMounted = false }
    }, [demoPost, id, navigate])

    const deletePost = async () => {
        if (!post || !window.confirm('Are you sure you want to delete this post?')) return
        setIsDeleting(true)
        try {
            const status = await appwriteService.deletePost(post.$id)
            if (status && post.featuredimage) await appwriteService.deleteFile(post.featuredimage)
            navigate('/')
        } catch (error) {
            console.error('Failed to delete post', error)
        } finally {
            setIsDeleting(false)
        }
    }

    if (loading) {
        return <div className="py-8 text-center"><Container>Loading story…</Container></div>
    }

    if (demoPost && post) {
        return <ArticleReadingView article={demoPost} isAuthor={false} />
    }

    return post ? (
        <div className="legacy-post">
            <Container>
                <Link to="/" className="back-link"><ArrowLeft size={16} /> Back to the journal</Link>
                {post.featuredimage && (
                    <div className="legacy-post-cover">
                        <ImageWithFallback
                            src={appwriteService.getFilePreview(post.featuredimage)}
                            alt={post.title || 'Post image'}
                        />
                        {isAuthor && (
                            <div className="author-controls">
                                <Link to={`/edit-post/${post.$id}`}>Edit story</Link>
                                <Button onClick={deletePost} disabled={isDeleting}>
                                    {isDeleting ? 'Deleting…' : 'Delete'}
                                </Button>
                            </div>
                        )}
                    </div>
                )}
                <header className="legacy-post-heading">
                    <p className="eyebrow">From the BlogNest community</p>
                    <h1>{post.title}</h1>
                    {isAuthor && !post.featuredimage && (
                        <div className="author-controls legacy-author-controls">
                            <Link to={`/edit-post/${post.$id}`}>Edit story</Link>
                            <Button onClick={deletePost} disabled={isDeleting}>
                                {isDeleting ? 'Deleting…' : 'Delete'}
                            </Button>
                        </div>
                    )}
                </header>
                <div className="browser-css article-body legacy-post-body">
                    {post.content ? parse(post.content) : <p>No content available</p>}
                </div>
            </Container>
        </div>
    ) : null
}
