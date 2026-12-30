import React from 'react'
import appwriteService from '../appwrite/config'
import { Link } from 'react-router-dom'
import ImageWithFallback from './ImageWithFallback'

function PostCard({ $id, title, featuredimage }) {
    return (
        <Link to={`/post/${$id}`} className="block h-full">
            <article className="managed-post-card">
                {featuredimage && (
                    <div className="managed-post-image">
                        <ImageWithFallback
                            src={appwriteService.getFilePreview(featuredimage)}
                            alt={title}
                            className="managed-post-card-image"
                        />
                    </div>
                )}
                <h2>{title}</h2>
            </article>
        </Link>
    )
}

export default PostCard