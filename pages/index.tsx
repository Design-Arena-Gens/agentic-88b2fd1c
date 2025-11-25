import { useState, useEffect } from 'react'
import Head from 'next/head'

export default function Home() {
  const [imageUrl, setImageUrl] = useState<string>('')
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string>('')

  const prompt = "A realistic photograph of an Indian farmer plowing a fertile agricultural field with two strong oxen (bulls), traditional wooden plow, rural Indian countryside, green crops, sunny day, photorealistic, high quality, detailed"

  const generateImage = () => {
    setLoading(true)
    setError('')

    // Using Pollinations AI - a free image generation service
    const encodedPrompt = encodeURIComponent(prompt)
    const timestamp = new Date().getTime()
    const newImageUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=1024&height=768&seed=${timestamp}&nologo=true`

    setImageUrl(newImageUrl)
  }

  useEffect(() => {
    generateImage()
  }, [])

  const handleImageLoad = () => {
    setLoading(false)
  }

  const handleImageError = () => {
    setLoading(false)
    setError('Failed to load image. Please try generating again.')
  }

  const downloadImage = () => {
    const link = document.createElement('a')
    link.href = imageUrl
    link.download = 'farmer-with-oxen.jpg'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <>
      <Head>
        <title>किसान और बैल - Farmer with Oxen</title>
        <meta name="description" content="Traditional Indian farming scene with farmer and oxen" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="container">
        <h1 className="title">🌾 किसान और बैल 🐂</h1>
        <p className="subtitle">Farmer Plowing Field with Two Oxen</p>

        <div className="card">
          <div className="image-container">
            {loading && (
              <div className="loading">
                <div className="spinner"></div>
                <p>Generating image...</p>
              </div>
            )}
            {imageUrl && (
              <img
                src={imageUrl}
                alt="Farmer plowing field with two oxen"
                onLoad={handleImageLoad}
                onError={handleImageError}
                style={{ display: loading ? 'none' : 'block' }}
              />
            )}
          </div>

          {error && <div className="error">{error}</div>}

          <div className="button-container">
            <button
              className="button"
              onClick={generateImage}
              disabled={loading}
            >
              🔄 Generate New Image
            </button>
            {imageUrl && !loading && (
              <button
                className="button"
                onClick={downloadImage}
              >
                📥 Download Image
              </button>
            )}
          </div>

          <div className="description">
            <h3 style={{ marginBottom: '0.5rem', color: '#667eea' }}>About this image:</h3>
            <p>
              This AI-generated image depicts a traditional Indian agricultural scene featuring
              a farmer (किसान) plowing a field with two oxen (बैल). This represents the timeless
              practice of farming that has been central to Indian agriculture for centuries. The
              oxen pull a traditional wooden plow through the fertile soil, preparing the land
              for sowing crops.
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
