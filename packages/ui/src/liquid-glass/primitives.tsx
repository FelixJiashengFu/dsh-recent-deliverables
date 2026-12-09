'use client'

import React, {
  forwardRef,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type HTMLAttributes,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from 'react'
import { GlassLayer, GlassSwap, type GlassMaterial, type GlassOptics } from './glass-layer'
export { GlassLayer, type GlassOptics }
import { GlassLens } from './glass-lens'
import { drawTrack, roundRect, scaleOptics } from './controls/glass/draw'
import { PRESS, pressedLens, saturate, sliderOptics, stepSpring, type Spring } from './controls/glass/physics'
import type { GlassTokens } from './controls/glass/tokens'
import { useGlassCanvas } from './controls/glass/useGlassCanvas'

// ---------------------------------------------------------------------------
// 1. GlassButton
// ---------------------------------------------------------------------------

export type GlassButtonVariant = 'clear' | 'tinted' | 'icon' | 'pill' | 'danger'
export type GlassButtonSize = 'xs' | 'sm' | 'md'

export type GlassButtonProps = {
  children?: ReactNode
  variant?: GlassButtonVariant
  size?: GlassButtonSize
  icon?: ReactNode
  iconPosition?: 'start' | 'end'
  material?: GlassMaterial
  tint?: number
  blur?: number
  pull?: boolean
  swell?: boolean
  swap?: boolean
  glassDisabled?: boolean
  theme?: 'light' | 'dark'
  optics?: GlassOptics
  className?: string
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'>

function resolveButtonOptics(theme?: 'light' | 'dark', optics?: GlassOptics): GlassOptics | undefined {
  if (!theme && !optics) return undefined
  const themed: GlassOptics =
    theme === 'dark'
      ? {
          tintColor: '#252834',
          borderColor: '#ffffff',
          borderAlpha: 0.24,
          dark: { tintColor: '#252834', borderColor: '#ffffff', borderAlpha: 0.24 },
        }
      : theme === 'light'
        ? {
            tintColor: '#ffffff',
            borderColor: '#000000',
            borderAlpha: 0.08,
            dark: { tintColor: '#ffffff', borderColor: '#000000', borderAlpha: 0.08 },
          }
        : {}
  return {
    ...themed,
    ...optics,
    ...(themed.dark || optics?.dark ? { dark: { ...themed.dark, ...optics?.dark } } : {}),
  }
}

export const GlassButton = forwardRef<HTMLButtonElement, GlassButtonProps>(function GlassButton(
  {
    children,
    variant = 'clear',
    size = 'sm',
    icon,
    iconPosition = 'start',
    material,
    tint,
    blur,
    pull = true,
    swell = true,
    swap = true,
    glassDisabled = false,
    theme,
    optics,
    className = '',
    type = 'button',
    ...rest
  },
  ref,
) {
  const resolvedMaterial: GlassMaterial =
    material ?? (variant === 'tinted' || variant === 'danger' ? 'tinted' : 'clear')
  const resolvedTint = tint ?? (resolvedMaterial === 'clear' ? (variant === 'pill' ? 0.72 : 0.62) : undefined)
  const resolvedBlur = blur ?? (resolvedMaterial === 'clear' ? 2.5 : 0)
  const resolvedOptics = useMemo(() => resolveButtonOptics(theme, optics), [theme, optics])

  const iconNode = icon ? (swap ? <GlassSwap>{icon}</GlassSwap> : icon) : null
  const labelNode =
    children !== undefined && children !== null && children !== false
      ? swap
        ? <GlassSwap>{children}</GlassSwap>
        : children
      : null

  return (
    <button
      ref={ref}
      type={type}
      data-glass-host=""
      data-glass-variant={variant}
      className={`rd-gbtn rd-gbtn-${variant} rd-gbtn-${size} ${className}`.trim()}
      {...rest}
    >
      <GlassLayer
        key={theme || 'auto'}
        material={resolvedMaterial}
        tint={resolvedTint}
        blur={resolvedBlur}
        pull={pull}
        swell={swell}
        disabled={glassDisabled}
        optics={resolvedOptics}
      />
      {iconPosition === 'start' && iconNode}
      {labelNode}
      {iconPosition === 'end' && iconNode}
    </button>
  )
})

// ---------------------------------------------------------------------------
// 2. GlassSegmentedTabs (powered by WebGL2 travelling GlassLens)
// ---------------------------------------------------------------------------

export type GlassTabOption<T extends string = string> = {
  value: T
  label: ReactNode
  icon?: ReactNode
  count?: number | string
  title?: string
  'aria-label'?: string
  disabled?: boolean
}

export type GlassSegmentedTabsProps<T extends string = string> = {
  options: readonly GlassTabOption<T>[]
  value: T | null
  onValueChange: (value: T) => void
  'aria-label': string
  role?: 'radiogroup' | 'tablist'
  size?: 'xs' | 'sm' | 'md'
  glassDisabled?: boolean
  className?: string
  fullWidth?: boolean
}

export function GlassSegmentedTabs<T extends string = string>({
  options,
  value,
  onValueChange,
  role = 'radiogroup',
  size = 'sm',
  glassDisabled = false,
  className = '',
  fullWidth = false,
  ...aria
}: GlassSegmentedTabsProps<T>) {
  const containerRef = useRef<HTMLDivElement>(null)

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const enabled = options.filter((o) => !o.disabled)
    if (enabled.length === 0) return
    const currentIndex = Math.max(0, enabled.findIndex((o) => o.value === value))
    let nextIndex = -1
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (currentIndex + 1) % enabled.length
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (currentIndex - 1 + enabled.length) % enabled.length
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = enabled.length - 1
    }
    if (nextIndex < 0) return
    event.preventDefault()
    const nextOption = enabled[nextIndex]
    onValueChange(nextOption.value)
    const buttons = containerRef.current?.querySelectorAll<HTMLButtonElement>('[data-seg-option="true"]')
    const targetBtn = buttons ? Array.from(buttons).find((b) => b.dataset.segValue === nextOption.value) : null
    targetBtn?.focus()
  }

  const itemRole = role === 'tablist' ? 'tab' : 'radio'

  return (
    <div
      ref={containerRef}
      role={role}
      aria-label={aria['aria-label']}
      data-glass-host=""
      onKeyDown={handleKeyDown}
      className={`rd-gseg rd-gseg-${size} ${fullWidth ? 'rd-gseg-full' : ''} ${className}`.trim()}
    >
      <GlassLens value={value} disabled={glassDisabled} />
      {options.map((opt) => {
        const selected = opt.value === value
        return (
          <button
            key={opt.value}
            type="button"
            role={itemRole}
            data-seg-option="true"
            data-seg-value={opt.value}
            aria-selected={itemRole === 'tab' ? selected : undefined}
            aria-checked={itemRole === 'radio' ? selected : undefined}
            tabIndex={selected ? 0 : -1}
            disabled={opt.disabled}
            title={opt.title}
            aria-label={opt['aria-label']}
            onClick={() => {
              if (!opt.disabled) onValueChange(opt.value)
            }}
            className={`rd-gseg-item ${selected ? 'is-selected' : ''}`}
          >
            {selected && <span aria-hidden="true" data-glass-highlight="" className="rd-gseg-hl" />}
            <span className="rd-gseg-label">
              {opt.icon && <span className="rd-gseg-icon">{opt.icon}</span>}
              <span>{opt.label}</span>
              {opt.count !== undefined && <span className="rd-gseg-count">{opt.count}</span>}
            </span>
          </button>
        )
      })}
    </div>
  )
}

// ---------------------------------------------------------------------------
// 3. GlassSearchInput (Search field with budding clear droplet)
// ---------------------------------------------------------------------------

const SEARCH_OPTICS: GlassOptics = {
  outlineColor: '#000000',
  outlineAlpha: 0.13,
  outlineWidth: 0.85,
  inner: 0.25,
  reflection: 0.25,
  caustic: 0.25,
  rim: 0.75,
  mirror: 0.25,
  saturation: 2,
  shadow: 1.74,
  shadowSoftness: 4.17,
  shadowOffset: 1.82,
  shadowFlush: true,
}

export type GlassSearchInputProps = {
  value: string
  onValueChange: (value: string) => void
  placeholder?: string
  clearLabel?: string
  start?: ReactNode
  glassDisabled?: boolean
  theme?: 'light' | 'dark'
  className?: string
  'aria-label'?: string
  onKeyDown?: (event: KeyboardEvent<HTMLInputElement>) => void
}

export function GlassSearchInput({
  value,
  onValueChange,
  placeholder,
  clearLabel = 'Clear',
  start,
  glassDisabled = false,
  theme,
  className = '',
  'aria-label': ariaLabel,
  onKeyDown,
}: GlassSearchInputProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const hasValue = value.length > 0
  const searchOptics = useMemo<GlassOptics>(() => {
    if (theme === 'dark') {
      return {
        ...SEARCH_OPTICS,
        tintColor: '#252834',
        borderColor: '#ffffff',
        borderAlpha: 0.22,
        outlineColor: '#000000',
        outlineAlpha: 0.28,
        dark: { tintColor: '#252834', tint: 0.70, borderColor: '#ffffff', borderAlpha: 0.22 },
      }
    }
    if (theme === 'light') {
      return {
        ...SEARCH_OPTICS,
        tintColor: '#ffffff',
        borderColor: '#000000',
        borderAlpha: 0.08,
        dark: { tintColor: '#ffffff', tint: 0.74, borderColor: '#000000', borderAlpha: 0.08 },
      }
    }
    return SEARCH_OPTICS
  }, [theme])

  return (
    <div
      data-glass-host=""
      className={`rd-gsearch ${hasValue ? 'has-value' : ''} ${className}`.trim()}
      onClick={(e) => {
        if (e.target !== inputRef.current && !(e.target as Element)?.closest?.('[data-glass-drop]')) {
          inputRef.current?.focus()
        }
      }}
    >
      <GlassLayer
        key={theme || 'auto'}
        material="clear"
        tint={theme === 'dark' ? 0.70 : 0.74}
        blur={3.5}
        swell={false}
        pull={false}
        droplet={hasValue ? 'apart' : 'merged'}
        disabled={glassDisabled}
        optics={searchOptics}
      />
      {start && <span className="rd-gsearch-start" aria-hidden="true">{start}</span>}
      <input
        ref={inputRef}
        type="text"
        name="rd-search"
        role="searchbox"
        className="rd-gsearch-input"
        value={value}
        placeholder={placeholder}
        aria-label={ariaLabel || placeholder}
        onChange={(e) => onValueChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Escape' && hasValue) {
            e.preventDefault()
            e.stopPropagation()
            onValueChange('')
            return
          }
          onKeyDown?.(e)
        }}
      />
      <span aria-hidden="true" className="rd-gsearch-spacer" style={{ width: hasValue ? 36 : 0 }} />
      <button
        type="button"
        data-glass-drop=""
        aria-label={clearLabel}
        aria-hidden={!hasValue || undefined}
        tabIndex={hasValue ? 0 : -1}
        className={`rd-gsearch-drop ${hasValue ? 'is-out' : ''}`}
        onClick={(e) => {
          e.stopPropagation()
          onValueChange('')
          inputRef.current?.focus()
        }}
      >
        <span aria-hidden="true" className="rd-gsearch-cross">
          <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round">
            <path d="M7 7l10 10M17 7 7 17" />
          </svg>
        </span>
      </button>
    </div>
  )
}

// ---------------------------------------------------------------------------
// 4. GlassSwitch (WebGL2 physical sliding lens switch with CSS fallback)
// ---------------------------------------------------------------------------

const SWITCH_TRACK = { w: 137, h: 60 }
const SWITCH_KNOB = { w: 81, h: 51 }
const SWITCH_PAD = (SWITCH_TRACK.h - SWITCH_KNOB.h) / 2
const SWITCH_MARGIN = { x: 42, top: 34, bottom: 84 }
const SWITCH_HEIGHTS = { sm: 20, md: 24 }
const FLICK = { speed: 0.11, window: 80 }

export type GlassSwitchProps = {
  checked: boolean
  onChange: (checked: boolean) => void
  disabled?: boolean
  size?: 'sm' | 'md'
  color?: string
  glassDisabled?: boolean
  'aria-label'?: string
  className?: string
}

function GlassSwitchCanvas({
  checked,
  sim,
  unit,
  w,
  h,
  travel,
  color,
}: {
  checked: boolean
  sim: React.MutableRefObject<{ pos: Spring; press: Spring; pressed: boolean; dragPos: number | null }>
  unit: number
  w: number
  h: number
  travel: number
  color?: string
}) {
  const { canvasRef } = useGlassCanvas({
    width: (SWITCH_TRACK.w + SWITCH_MARGIN.x * 2) * unit,
    height: (SWITCH_TRACK.h + SWITCH_MARGIN.top + SWITCH_MARGIN.bottom) * unit,
    unit,
    cursorLight: true,
    step(dt, reduced) {
      const s = sim.current
      const target = s.dragPos ?? (checked ? 1 : 0)
      if (reduced) {
        s.pos = { x: target, v: 0 }
        s.press = { x: s.pressed ? 1 : 0, v: 0 }
        return false
      }
      const travelling = s.dragPos === null && Math.abs(s.pos.x - target) > 0.08
      const a = s.dragPos !== null ? stepSpring(s.pos, target, 40, 1, dt) : stepSpring(s.pos, target, 15, 0.7, dt)
      const b = stepSpring(s.press, s.pressed || travelling ? 1 : 0, PRESS.omega, PRESS.zeta, dt)
      return a || b
    },
    draw(bg, _fg, tokens) {
      const s = sim.current
      drawTrack(bg, {
        x: SWITCH_MARGIN.x * unit,
        y: (SWITCH_MARGIN.top + SWITCH_TRACK.h / 2) * unit,
        length: w,
        height: h,
        fillEnd: (SWITCH_MARGIN.x + SWITCH_TRACK.w) * unit,
        track: tokens.track,
        accent: color ?? tokens.accent,
        fillOpacity: saturate(s.pos.x),
      })
      const lensScale = 1.55
      const k = (SWITCH_KNOB.h * lensScale) / 120
      const o = { ...scaleOptics(sliderOptics, k), refraction: 26, cornerRadius: 999 }
      const lens = pressedLens(s.press.x, SWITCH_KNOB, { w: SWITCH_KNOB.w * lensScale, h: SWITCH_KNOB.h * lensScale }, 1, o)
      return {
        ...lens,
        x: SWITCH_MARGIN.x + SWITCH_PAD + SWITCH_KNOB.w / 2 + s.pos.x * travel,
        y: SWITCH_MARGIN.top + SWITCH_TRACK.h / 2,
        stretchX: 1,
        stretchY: 1,
        shiftX: 0,
        frostCenter: '#ffffff',
        frostEdge: '#e9ebef',
      }
    },
  })

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="rd-gswitch-canvas"
      style={{
        left: -SWITCH_MARGIN.x * unit,
        top: -SWITCH_MARGIN.top * unit,
        width: (SWITCH_TRACK.w + SWITCH_MARGIN.x * 2) * unit,
        height: (SWITCH_TRACK.h + SWITCH_MARGIN.top + SWITCH_MARGIN.bottom) * unit,
      }}
    />
  )
}

export function GlassSwitch({
  checked,
  onChange,
  disabled = false,
  size = 'sm',
  color,
  glassDisabled = false,
  'aria-label': ariaLabel,
  className = '',
}: GlassSwitchProps) {
  const unit = SWITCH_HEIGHTS[size] / SWITCH_TRACK.h
  const w = SWITCH_TRACK.w * unit
  const h = SWITCH_TRACK.h * unit
  const travel = SWITCH_TRACK.w - SWITCH_KNOB.w - SWITCH_PAD * 2

  const sim = useRef({
    pos: { x: checked ? 1 : 0, v: 0 } as Spring,
    press: { x: 0, v: 0 } as Spring,
    pressed: false,
    dragPos: null as number | null,
  })
  const drag = useRef<{ id: number; startX: number; startPos: number; moved: boolean; trail: { x: number; t: number }[] } | null>(null)
  const pointerHandled = useRef(false)

  const localX = (e: PointerEvent<HTMLButtonElement>) => e.clientX - e.currentTarget.getBoundingClientRect().left

  const onPointerDown = (e: PointerEvent<HTMLButtonElement>) => {
    if (disabled || e.button !== 0 || drag.current) return
    try {
      e.currentTarget.setPointerCapture(e.pointerId)
    } catch {}
    sim.current.pressed = true
    drag.current = {
      id: e.pointerId,
      startX: localX(e),
      startPos: checked ? 1 : 0,
      moved: false,
      trail: [{ x: localX(e), t: e.timeStamp }],
    }
  }

  const onPointerMove = (e: PointerEvent<HTMLButtonElement>) => {
    const d = drag.current
    if (!d || e.pointerId !== d.id) return
    d.trail.push({ x: localX(e), t: e.timeStamp })
    while (d.trail.length > 2 && e.timeStamp - d.trail[0].t > FLICK.window) d.trail.shift()
    const dx = localX(e) - d.startX
    if (!d.moved && Math.abs(dx) < 3) return
    d.moved = true
    sim.current.dragPos = saturate(d.startPos + dx / (travel * unit))
  }

  const onPointerUp = (e: PointerEvent<HTMLButtonElement>) => {
    const d = drag.current
    if (d && e.pointerId !== d.id) return
    drag.current = null
    const s = sim.current
    s.pressed = false
    if (!d) return
    if (e.type === 'pointercancel') {
      s.dragPos = null
      return
    }
    const first = d.trail[0]
    const span = e.timeStamp - first.t
    const speed = span > 0 && span <= FLICK.window * 2 ? (localX(e) - first.x) / span : 0
    const next = !d.moved ? !checked : Math.abs(speed) >= FLICK.speed ? speed > 0 : (s.dragPos ?? 0) > 0.5
    s.dragPos = null
    pointerHandled.current = true
    onChange(next)
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      disabled={disabled}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onClick={() => {
        if (pointerHandled.current) {
          pointerHandled.current = false
          return
        }
        if (!disabled) onChange(!checked)
      }}
      className={`rd-gswitch ${checked ? 'is-on' : ''} ${glassDisabled ? 'is-frosted' : ''} ${className}`.trim()}
      style={{ width: w, height: h }}
    >
      {!glassDisabled ? (
        <GlassSwitchCanvas checked={checked} sim={sim} unit={unit} w={w} h={h} travel={travel} color={color} />
      ) : (
        <span aria-hidden="true" className="rd-gswitch-fallback" />
      )}
    </button>
  )
}

// ---------------------------------------------------------------------------
// 5. GlassCheckbox (WebGL2 refracting cap checkbox with CSS fallback)
// ---------------------------------------------------------------------------

const CB_BOX = 100
const CB_MARGIN = { x: 28, top: 28, bottom: 72 }
const CB_CAP = 1.2
const CB_REST_BEND = 0.55

export type GlassCheckboxProps = {
  checked: boolean
  onChange: (checked: boolean) => void
  disabled?: boolean
  size?: number
  color?: string
  glassDisabled?: boolean
  'aria-label'?: string
  className?: string
}

function GlassCheckboxCanvas({
  checked,
  box,
  pressedRef,
  color,
}: {
  checked: boolean
  box: number
  pressedRef: React.MutableRefObject<boolean>
  color?: string
}) {
  const unit = box / CB_BOX
  const sim = useRef({ fill: { x: checked ? 1 : 0, v: 0 } as Spring, press: { x: 0, v: 0 } as Spring })
  const size = { width: (CB_BOX + CB_MARGIN.x * 2) * unit, height: (CB_BOX + CB_MARGIN.top + CB_MARGIN.bottom) * unit }

  const { canvasRef } = useGlassCanvas({
    ...size,
    unit,
    cursorLight: true,
    step(dt, reduced) {
      const s = sim.current
      if (reduced) {
        s.fill = { x: checked ? 1 : 0, v: 0 }
        s.press = { x: pressedRef.current ? 1 : 0, v: 0 }
        return false
      }
      const a = stepSpring(s.fill, checked ? 1 : 0, 18, 1, dt)
      const b = stepSpring(s.press, pressedRef.current ? 1 : 0, PRESS.omega, PRESS.zeta, dt)
      return a || b
    },
    draw(bg, _fg, tokens: GlassTokens) {
      const s = sim.current
      const x = CB_MARGIN.x * unit
      const y = CB_MARGIN.top * unit
      const radius = 30
      const r = (radius / CB_BOX) * box
      roundRect(bg, x, y, box, box, r)
      bg.fillStyle = tokens.well
      bg.fill()
      const p = saturate(s.fill.x)
      if (p > 0) {
        bg.save()
        bg.globalAlpha = p
        roundRect(bg, x, y, box, box, r)
        bg.fillStyle = color ?? tokens.accent
        bg.fill()
        if (p > 0.02) {
          const cx = x + box / 2
          const cy = y + box / 2
          const pts = [
            [-0.27, 0.02],
            [-0.08, 0.2],
            [0.29, -0.2],
          ].map(([px, py]) => [cx + px * box, cy + py * box])
          const l1 = Math.hypot(pts[1][0] - pts[0][0], pts[1][1] - pts[0][1])
          const l2 = Math.hypot(pts[2][0] - pts[1][0], pts[2][1] - pts[1][1])
          bg.strokeStyle = '#ffffff'
          bg.lineWidth = box * 0.13
          bg.lineCap = 'round'
          bg.lineJoin = 'round'
          bg.setLineDash([l1 + l2, l1 + l2])
          bg.lineDashOffset = (l1 + l2) * (1 - p)
          bg.beginPath()
          bg.moveTo(pts[0][0], pts[0][1])
          bg.lineTo(pts[1][0], pts[1][1])
          bg.lineTo(pts[2][0], pts[2][1])
          bg.stroke()
        }
        bg.restore()
      }
      const swell = 1.18
      const scaled = scaleOptics(sliderOptics, (CB_BOX * CB_CAP * swell) / 120)
      const o = { ...scaled, restRefraction: scaled.refraction * CB_REST_BEND, cornerRadius: radius * CB_CAP * swell }
      const lens = pressedLens(s.press.x, { w: CB_BOX * CB_CAP, h: CB_BOX * CB_CAP }, { w: CB_BOX * CB_CAP * swell, h: CB_BOX * CB_CAP * swell }, 0, o)
      lens.radius = radius * (lens.hy / (CB_BOX / 2))
      return { ...lens, x: CB_MARGIN.x + CB_BOX / 2, y: CB_MARGIN.top + CB_BOX / 2, stretchX: 1, stretchY: 1, shiftX: 0 }
    },
  })

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="rd-gcheck-canvas"
      style={{ left: -CB_MARGIN.x * unit, top: -CB_MARGIN.top * unit, ...size }}
    />
  )
}

export function GlassCheckbox({
  checked,
  onChange,
  disabled = false,
  size = 20,
  color,
  glassDisabled = false,
  'aria-label': ariaLabel,
  className = '',
}: GlassCheckboxProps) {
  const pressedRef = useRef(false)
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={ariaLabel}
      disabled={disabled}
      onPointerDown={() => { pressedRef.current = true }}
      onPointerUp={() => { pressedRef.current = false }}
      onPointerLeave={() => { pressedRef.current = false }}
      onPointerCancel={() => { pressedRef.current = false }}
      onClick={(e) => {
        e.stopPropagation()
        if (!disabled) onChange(!checked)
      }}
      className={`rd-gcheck ${checked ? 'is-checked' : ''} ${glassDisabled ? 'is-frosted' : ''} ${className}`.trim()}
      style={{ width: size, height: size }}
    >
      {!glassDisabled ? (
        <GlassCheckboxCanvas checked={checked} box={size} pressedRef={pressedRef} color={color} />
      ) : (
        <span aria-hidden="true" className="rd-gcheck-fallback" />
      )}
    </button>
  )
}

// ---------------------------------------------------------------------------
// 6. GlassSurface (Card / Pane / Toast surface with rim bending)
// ---------------------------------------------------------------------------

const CARD_OPTICS: GlassOptics = {
  bendMode: 'radial',
  borderColor: '#000000',
  borderAlpha: 0,
  borderWidth: 0.95,
  outlineColor: '#000000',
  outlineAlpha: 0,
  outlineWidth: 0.1,
  frostMix: 1,
  frostEdge: 1,
  saturation: 1.5,
  refraction: 1,
  bendDepth: 0.7,
  bendCurve: 12,
  dispersion: 0,
  magnify: 0,
  light: 0,
  cursorLight: false,
  shadow: 0,
  dark: {
    tintColor: '#282828',
    tint: 0.62,
    borderColor: '#ffffff',
    borderAlpha: 0.45,
    outlineColor: '#000000',
    outlineAlpha: 0.17,
  },
}

const PANE_OPTICS: GlassOptics = {
  bendMode: 'radial',
  borderColor: '#000000',
  borderAlpha: 0.08,
  borderWidth: 0.3,
  frostMix: 0.89,
  frostEdge: 1.15,
  saturation: 1.5,
  refraction: 1,
  bendDepth: 0.7,
  bendCurve: 12,
  dispersion: 0,
  magnify: 0,
  light: 0,
  cursorLight: false,
  shadow: 0,
  dark: {
    tintColor: '#1a1c22',
    tint: 0.64,
    borderColor: '#ffffff',
    borderAlpha: 0.55,
  },
}

export type GlassSurfaceProps = {
  children: ReactNode
  variant?: 'card' | 'pane' | 'toast'
  theme?: 'light' | 'dark'
  tint?: number
  blur?: number
  live?: boolean
  glassDisabled?: boolean
  optics?: GlassOptics
  className?: string
  innerClassName?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'>

export const GlassSurface = forwardRef<HTMLDivElement, GlassSurfaceProps>(function GlassSurface(
  {
    children,
    variant = 'pane',
    theme,
    tint,
    blur,
    live = false,
    glassDisabled = false,
    optics,
    className = '',
    innerClassName = '',
    style,
    ...rest
  },
  ref,
) {
  const defaultTint =
    variant === 'card'
      ? (theme === 'dark' ? 0.64 : 0.82)
      : variant === 'toast'
        ? (theme === 'dark' ? 0.66 : 0.78)
        : (theme === 'dark' ? 0.68 : 0.84)
  const defaultBlur = variant === 'card' ? 3 : 10.25
  const resolvedTint = tint ?? defaultTint
  const resolvedBlur = blur ?? defaultBlur

  const mergedOptics = useMemo<GlassOptics>(() => {
    const base = variant === 'card' ? CARD_OPTICS : PANE_OPTICS
    const explicitTheme =
      theme === 'dark'
        ? {
            tintColor: base.dark?.tintColor ?? '#1e212a',
            borderColor: base.dark?.borderColor ?? '#ffffff',
            borderAlpha: base.dark?.borderAlpha ?? 0.45,
          }
        : theme === 'light'
          ? {
              tintColor: '#ffffff',
              borderColor: '#000000',
              borderAlpha: 0.08,
            }
          : {}
    const explicitDark =
      theme === 'light'
        ? {
            tintColor: '#ffffff',
            tint: resolvedTint,
            borderColor: '#000000',
            borderAlpha: 0.08,
          }
        : {
            ...base.dark,
            tint: tint ?? base.dark?.tint,
            ...optics?.dark,
          }
    return {
      ...base,
      ...explicitTheme,
      ...optics,
      dark: explicitDark,
    }
  }, [variant, theme, optics, tint, resolvedTint])

  return (
    <div
      ref={ref}
      data-glass-host=""
      data-glass-surface={variant}
      className={`rd-gsurface rd-gsurface-${variant} ${className}`.trim()}
      style={style}
      {...rest}
    >
      <GlassLayer
        key={theme || 'auto'}
        material="clear"
        tint={resolvedTint}
        blur={resolvedBlur}
        live={live}
        swell={false}
        pull={false}
        disabled={glassDisabled}
        optics={mergedOptics}
      />
      <span aria-hidden="true" className="rd-gsurface-shadow" />
      <div className={`rd-gsurface-inner ${innerClassName}`.trim()}>{children}</div>
    </div>
  )
})

export function getFloatingPanelOptics(theme: 'light' | 'dark'): GlassOptics {
  if (theme === 'dark') {
    return {
      ...PANE_OPTICS,
      saturation: 1.45,
      tintColor: '#171a22',
      borderColor: '#ffffff',
      borderAlpha: 0.36,
      borderWidth: 0.6,
      frostMix: 0.86,
      frostEdge: 1.15,
      dark: {
        tintColor: '#171a22',
        tint: 0.56,
        borderColor: '#ffffff',
        borderAlpha: 0.36,
      },
    }
  }
  return {
    ...PANE_OPTICS,
    saturation: 1.45,
    tintColor: '#f7f9ff',
    borderColor: '#000000',
    borderAlpha: 0.08,
    borderWidth: 0.4,
    frostMix: 0.88,
    frostEdge: 1.15,
    dark: {
      tintColor: '#f7f9ff',
      tint: 0.66,
      borderColor: '#000000',
      borderAlpha: 0.08,
    },
  }
}
