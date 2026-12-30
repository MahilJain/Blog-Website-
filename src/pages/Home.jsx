import { useEffect, useMemo, useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Clock3, Mail, Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import appwriteService from '../appwrite/config'
import ImageWithFallback from '../components/ImageWithFallback'
import { demoPosts, categories } from '../data/posts'

const formatDate = (date) =>
    new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(date))

function Home() {
    const [posts, setPosts] = useState(demoPosts)
    const [activeCategory, setActiveCategory] = useState('All stories')
    const [search, setSearch] = useState('')
    const [email, setEmail] = useState('')
    const [subscribed, setSubscribed] = useState(false)

    useEffect(() => {
        let isMounted = true

        appwriteService
            .getPosts()
            .then((response) => {
                if (isMounted && response?.documents?.length) {
                    const existingIds = new Set(demoPosts.map((post) => post.$id))
                    const livePosts = response.documents
                        .filter((post) => !existingIds.has(post.$id))
                        .map((post) => ({
                            ...post,
                            excerpt: post.excerpt || 'A fresh story from the BlogNest community.',
                            category: post.category || 'Community',
                            tags: post.tags || ['Community'],
                            date: post.$createdAt || new Date().toISOString(),
                            readTime: '5 min read',
                            author: 'BlogNest contributor',
                            image: post.featuredimage
                                ? appwriteService.getFilePreview(post.featuredimage)
                                : null,
                            imageAlt: post.title,
                        }))
                    setPosts([...demoPosts, ...livePosts])
                }
            })
            .catch((error) => {
                console.error('Unable to load published posts', error)
            })
        return () => {
            isMounted = false
        }
    }, [])

    const featuredPost = demoPosts[0]
    const filteredPosts = useMemo(() => {
        const query = search.trim().toLowerCase()

        return posts.filter((post) => {
            const matchesCategory =
                activeCategory === 'All stories' || post.category === activeCategory
            const matchesSearch =
                !query ||
                `${post.title} ${post.excerpt} ${post.category} ${post.tags.join(' ')}`
                    .toLowerCase()
                    .includes(query)

            return matchesCategory && matchesSearch && post.$id !== featuredPost.$id
        })
    }, [activeCategory, featuredPost.$id, posts, search])

    const subscribe = (event) => {
        event.preventDefault()
        if (email.trim()) setSubscribed(true)
    }

    return (
        <div className="home-page">
            <section className="hero-section page-width" aria-labelledby="hero-title">
                <div className="hero-copy">
                    <p className="eyebrow"><span className="eyebrow-dot" /> A journal for the curious</p>
                    <h1 id="hero-title">A little more <em>thought.</em><br />A little less noise.</h1>
                    <p className="hero-description">
                        Essays on creativity, design, and the everyday things that make a life.
                        Take what you need, stay as long as you like.
                    </p>
                    <a href="#articles" className="text-link hero-cta">
                        Find your next read <ArrowDown size={16} />
                    </a>
                    <div className="hero-byline">
                        <div className="avatar-stack" aria-hidden="true">
                            <img src={featuredPost.authorImage} alt="" />
                            <span>+2k</span>
                        </div>
                        <span>Good ideas, shared with <strong>2,400+ readers</strong></span>
                    </div>
                </div>

                <Link to={`/post/${featuredPost.$id}`} className="featured-card">
                    <div className="featured-image-wrap">
                        <ImageWithFallback src={featuredPost.image} alt={featuredPost.imageAlt} className="featured-image" />
                        <span className="image-label">The Sunday Edition</span>
                    </div>
                    <div className="featured-content">
                        <div className="featured-meta">
                            <span className="category-label">{featuredPost.category}</span>
                            <span className="meta-divider" />
                            <span>{formatDate(featuredPost.date)}</span>
                            <span className="meta-divider" />
                            <span><Clock3 size={14} /> {featuredPost.readTime}</span>
                        </div>
                        <h2>{featuredPost.title}</h2>
                        <p>{featuredPost.excerpt}</p>
                        <span className="featured-read">Read the story <ArrowUpRight size={17} /></span>
                    </div>
                </Link>
            </section>

            <section id="articles" className="articles-section page-width" aria-labelledby="articles-title">
                <div className="section-heading">
                    <div>
                        <p className="eyebrow">From the journal</p>
                        <h2 id="articles-title">Freshly written</h2>
                    </div>
                    <label className="search-field">
                        <Search size={17} aria-hidden="true" />
                        <span className="sr-only">Search articles</span>
                        <input
                            type="search"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Search stories"
                        />
                    </label>
                </div>
                <div className="filter-row" role="group" aria-label="Filter articles by category">
                    {categories.map((category) => (
                        <button
                            type="button"
                            key={category}
                            className={`filter-chip${activeCategory === category ? ' is-active' : ''}`}
                            aria-pressed={activeCategory === category}
                            onClick={() => setActiveCategory(category)}
                        >
                            {category}
                        </button>
                    ))}
                    <span className="story-count">{filteredPosts.length} stories</span>
                </div>

                {filteredPosts.length ? (
                    <div className="article-grid">
                        {filteredPosts.map((post, index) => (
                            <Link to={`/post/${post.$id}`} className="article-card" key={post.$id}>
                                <div className="article-image-wrap">
                                    {post.image ? (
                                        <ImageWithFallback
                                            src={post.image}
                                            alt={post.imageAlt || post.title}
                                            className="article-card-image"
                                            loading="lazy"
                                        />
                                    ) : (
                                        <div className="article-image-placeholder" aria-hidden="true">
                                            <span>BN</span>
                                        </div>
                                    )}
                                    <span className="article-number">{String(index + 1).padStart(2, '0')}</span>
                                </div>
                                <div className="article-card-body">
                                    <div className="article-meta">
                                        <span className="category-label">{post.category}</span>
                                        <span>{formatDate(post.date)}</span>
                                    </div>
                                    <h3>{post.title}</h3>
                                    <p className="article-excerpt">{post.excerpt}</p>
                                    <div className="article-card-bottom">
                                        <div className="tag-list">
                                            {post.tags.slice(0, 2).map((tag) => <span key={tag}>{tag}</span>)}
                                        </div>
                                        <span className="card-read-time"><Clock3 size={14} /> {post.readTime}</span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="empty-feed">
                        <h3>No stories in this corner yet.</h3>
                        <p>Try another topic or clear your search to see more.</p>
                    </div>
                )}
            </section>

            <section id="about" className="about-section page-width">
                <div className="about-mark" aria-hidden="true">B.</div>
                <div className="about-copy">
                    <p className="eyebrow">A note about us</p>
                    <h2>For people who still like to <em>linger.</em></h2>
                    <p>
                        BlogNest is a quiet place for useful ideas and honest stories. No hot takes,
                        no hustle sermons—just thoughtful words from people paying attention.
                    </p>
                    <a href="#newsletter" className="text-link">A little more about BlogNest <ArrowRight size={16} /></a>
                </div>
                <div className="about-aside">
                    <span>Our small promise</span>
                    <p>We’ll only send you something worth your time.</p>
                    <span className="handwritten">— The BlogNest editors</span>
                </div>
            </section>

            <section id="newsletter" className="newsletter-section page-width">
                <div className="newsletter-card">
                    <div className="newsletter-icon"><Mail size={21} /></div>
                    <p className="eyebrow">The Sunday letter</p>
                    <h2>A good read, <em>once a week.</em></h2>
                    <p className="newsletter-description">
                        Our favorite stories and a thought to take into your week. No noise, ever.
                    </p>
                    {subscribed ? (
                        <p className="subscribe-success" role="status">You’re on the list. See you Sunday.</p>
                    ) : (
                        <form className="newsletter-form" onSubmit={subscribe}>
                            <label className="sr-only" htmlFor="newsletter-email">Your email address</label>
                            <input
                                id="newsletter-email"
                                type="email"
                                autoComplete="email"
                                placeholder="you@example.com"
                                value={email}
                                onChange={(event) => setEmail(event.target.value)}
                                required
                            />
                            <button type="submit">Count me in <ArrowRight size={16} /></button>
                        </form>
                    )}
                    <span className="newsletter-footnote">Join 2,400+ thoughtful readers. Unsubscribe anytime.</span>
                </div>
            </section>
        </div>
    )
}

export default Home
