import React, { useEffect, useRef, useState } from 'react'
import { Globe, ArrowRight } from 'lucide-react'

const VIDEO_SRC = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_074625_a81f018a-956b-43fb-9aee-4d1508e30e6a.mp4'

function animateOpacity(el: HTMLElement | HTMLVideoElement, from: number, to: number, duration = 500) {
  const start = performance.now()
  function frame(now: number) {
    const t = Math.min(1, (now - start) / duration)
    const v = from + (to - from) * t
    el.style.opacity = String(v)
    if (t < 1) requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
}

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [subscribed, setSubscribed] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    video.style.opacity = '0'

    function onCanPlay() {
      video.play().catch(() => {})
      animateOpacity(video, 0, 1, 500)
    }

    function onTimeUpdate() {
      const rem = video.duration - video.currentTime
      if (!isNaN(rem) && rem <= 0.55) {
        animateOpacity(video, parseFloat(video.style.opacity || '1'), 0, 500)
      }
    }

    function onEnded() {
      video.style.opacity = '0'
      setTimeout(() => {
        video.currentTime = 0
        video.play().catch(() => {})
        animateOpacity(video, 0, 1, 500)
      }, 100)
    }

    video.addEventListener('canplay', onCanPlay)
    video.addEventListener('timeupdate', onTimeUpdate)
    video.addEventListener('ended', onEnded)

    return () => {
      video.removeEventListener('canplay', onCanPlay)
      video.removeEventListener('timeupdate', onTimeUpdate)
      video.removeEventListener('ended', onEnded)
    }
  }, [])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const form = e.target as HTMLFormElement
    const input = form.elements.namedItem('email') as HTMLInputElement
    if (input.value) {
      localStorage.setItem('asme_signup', input.value)
      setSubscribed(true)
    }
  }

  return (
    <section ref={containerRef} className="min-h-screen relative overflow-hidden flex flex-col">
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover object-bottom"
        src={VIDEO_SRC}
        muted
        autoPlay
        playsInline
        preload="auto"
      />

      <nav className="relative z-20 px-6 py-6">
        <div className="liquid-glass rounded-full max-w-5xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center">
            <Globe size={24} className="text-white" />
            <span className="ml-3 text-white font-semibold text-lg">Asme</span>
            <div className="hidden md:flex ml-8 gap-8">
              <a className="text-white/80 hover:text-white text-sm font-medium">Features</a>
              <a className="text-white/80 hover:text-white text-sm font-medium">Pricing</a>
              <a className="text-white/80 hover:text-white text-sm font-medium">About</a>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="text-white text-sm font-medium">Sign Up</button>
            <button className="liquid-glass rounded-full px-6 py-2 text-white text-sm font-medium">Login</button>
          </div>
        </div>
      </nav>

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-12 text-center -translate-y-[20%]">
        <h1 className="text-7xl md:text-8xl lg:text-9xl text-white tracking-tight whitespace-nowrap instrument">
          Know it then <em className="italic instrument-italic">all</em>
        </h1>

        <form onSubmit={handleSubmit} className="mt-8 w-full max-w-xl">
          <div className="liquid-glass rounded-full pl-6 pr-2 py-2 flex items-center gap-3">
            <input
              name="email"
              className="bg-transparent outline-none w-full text-white placeholder:text-white/40"
              placeholder="Enter your email"
            />
            <button aria-label="submit" className="bg-white rounded-full p-3 text-black">
              <ArrowRight size={20} />
            </button>
          </div>
        </form>

        <p className="text-white text-sm leading-relaxed px-4 mt-4 max-w-2xl">
          Stay updated with the latest news and insights. Subscribe to our newsletter today and never miss out on exciting updates.
        </p>

        <div className="mt-6">
          <button className="liquid-glass rounded-full px-8 py-3 text-white text-sm font-medium hover:bg-white/5 transition-colors">Manifesto</button>
        </div>
      </div>

      <footer className="relative z-10 flex justify-center gap-4 pb-12">
        <button className="liquid-glass rounded-full p-4 text-white/80 hover:text-white hover:bg-white/5 transition-all">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 0-.9-3.8 8.5 8.5 0 1 0-15 7A8.5 8.5 0 0 0 21 11.5z"></path></svg>
        </button>
        <button className="liquid-glass rounded-full p-4 text-white/80 hover:text-white hover:bg-white/5 transition-all">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53A4.48 4.48 0 0 0 22.43.36 9 9 0 0 1 20 3z"></path></svg>
        </button>
        <button className="liquid-glass rounded-full p-4 text-white/80 hover:text-white hover:bg-white/5 transition-all">
          <Globe size={20} />
        </button>
      </footer>

      {subscribed && (
        <div className="absolute top-6 right-6 liquid-glass rounded-full px-4 py-2 text-black bg-white/5">Thanks — you're subscribed</div>
      )}
    </section>
  )
}
