'use client'

import { useCallback, useEffect, useRef } from 'react'

import { getGlassRuntime, type GlassViewHandle, type GlassViewSpec, type GlassViewStats } from './runtime'

/**
 * Registers a canvas with the shared glass renderer. The spec is read fresh every
 * frame, so callers keep animation state in refs and simply return a new spec.
 */
export function useGlassCanvas(spec: GlassViewSpec) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const specRef = useRef(spec)
  specRef.current = spec
  const handle = useRef<GlassViewHandle | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    let disposed = false
    Promise.resolve(getGlassRuntime())
      .then((runtime) => runtime.createView(canvas, () => specRef.current))
      .then((view) => {
        if (disposed) view.dispose()
        else handle.current = view
      })
      .catch((error) => console.warn('Liquid glass renderer unavailable', error))
    return () => {
      disposed = true
      handle.current?.dispose()
      handle.current = null
    }
  }, [])

  // Repaint only when visual primitive fields in `spec` change, never on unrelated parent renders.
  const prevSigRef = useRef<string | null>(null)
  let sig = ''
  try {
    sig = JSON.stringify(spec, (_key, value) => (typeof value === 'function' ? undefined : value))
  } catch {
    sig = ''
  }
  useEffect(() => {
    if (prevSigRef.current === null || prevSigRef.current !== sig) {
      prevSigRef.current = sig
      handle.current?.invalidate()
    }
  }, [sig])

  const invalidate = useCallback(() => handle.current?.invalidate(), [])
  /** Running totals of GPU passes for this canvas (zero until the renderer is up). */
  const stats = useCallback((): GlassViewStats => handle.current?.stats() ?? { renders: 0, ms: 0 }, [])
  return { canvasRef, invalidate, stats }
}
