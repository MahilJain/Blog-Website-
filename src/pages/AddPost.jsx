import React from 'react'
import { Container, PostForm } from "../components"

function AddPost() {
    return (
        <div className="py-8">
            <Container>
                <div className="mb-6">
                    <h1 className="manage-page-title">Create a post</h1>
                    <p className="manage-page-description">Add a title, write your story, and choose a featured image to publish.</p>
                </div>
                <PostForm />
            </Container>
        </div>
    )
}
export default AddPost;