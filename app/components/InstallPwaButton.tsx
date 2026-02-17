"use client"

import { useEffect, useState } from "react"

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>
}

export default function InstallPwaButton({ className = "" }: { className?: string }) {
  const [installEvent, setInstallEvent] = useState<BeforeInstallPromptEvent | null>(null)
  const [isInstalled, setIsInstalled] = useState(false)
  const [showIosHint, setShowIosHint] = useState(false)

  useEffect(() => {
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true
    setIsInstalled(standalone)

    const onBeforeInstallPrompt = (event: Event) => {
      event.preventDefault()
      setInstallEvent(event as BeforeInstallPromptEvent)
    }

    const onInstalled = () => {
      setIsInstalled(true)
      setInstallEvent(null)
      setShowIosHint(false)
    }

    window.addEventListener("beforeinstallprompt", onBeforeInstallPrompt)
    window.addEventListener("appinstalled", onInstalled)

    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstallPrompt)
      window.removeEventListener("appinstalled", onInstalled)
    }
  }, [])

  const handleInstall = async () => {
    if (isInstalled) return

    if (installEvent) {
      await installEvent.prompt()
      const result = await installEvent.userChoice
      if (result.outcome === "accepted") {
        setIsInstalled(true)
      }
      setInstallEvent(null)
      return
    }

    const isIOS = /iphone|ipad|ipod/i.test(window.navigator.userAgent)
    if (isIOS) {
      setShowIosHint(true)
    }
  }

  if (isInstalled) return null

  return (
    <div className="relative">
      <button
        type="button"
        onClick={handleInstall}
        className={`rounded-full border border-[var(--ink)] px-4 py-2 text-xs uppercase tracking-[0.2em] ${className}`.trim()}
      >
        Install app
      </button>
      {showIosHint && (
        <div className="absolute right-0 top-[calc(100%+0.5rem)] z-20 w-72 rounded-2xl border border-[var(--stone)] bg-[var(--paper)] p-3 text-xs text-ink-soft shadow-[var(--shadow-soft)]">
          On iPhone/iPad: tap Share, then choose Add to Home Screen.
        </div>
      )}
    </div>
  )
}
