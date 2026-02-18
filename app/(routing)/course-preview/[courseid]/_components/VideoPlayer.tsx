import React from 'react'

interface VideoPlayerProps {

    videoUrl: string | undefined
}
const VideoPlayer = ({videoUrl}: VideoPlayerProps) => {

    const embedUrl = videoUrl?.replace('watch?v=', 'embed/')
  return (
    <iframe
    width={950}
    key={videoUrl}
    height={500}
    className='rounded-sm'
    src={embedUrl}
    allowFullScreen
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"

    >
    </iframe>
  )
}

export default VideoPlayer
