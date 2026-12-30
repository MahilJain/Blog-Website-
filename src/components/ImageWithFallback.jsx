import { useEffect, useState } from 'react'

function ImageWithFallback({ src, alt, className = '', ...props }) {
    const [failed, setFailed] = useState(!src)

    useEffect(() => {
        setFailed(!src)
    }, [src])

    if (failed || !src) {
        return (
            <div className={`image-fallback ${className}`} role="img" aria-label={`${alt || 'Image'} unavailable`}>
                <span aria-hidden="true">B.</span>
            </div>
        )
    }

    return (
        <img
            {...props}
            src={src}
            alt={alt}
            className={className}
            onError={() => setFailed(true)}
        />
    )
}

export default ImageWithFallback
