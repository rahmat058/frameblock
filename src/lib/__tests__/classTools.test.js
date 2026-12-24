import { describe, it, expect } from 'vitest'
import {
  tokenizeClasses,
  toggleClassStr,
  addClass,
  removeClass,
  EXCLUSIVE_GROUPS,
  hasClass,
} from '@/lib/classTools'

describe('class tools', () => {
  it('tokenizes and checks classes', () => {
    expect(tokenizeClasses('  text-sm   font-bold ')).toEqual(['text-sm', 'font-bold'])
    expect(hasClass('text-sm font-bold', 'font-bold')).toBe(true)
    expect(hasClass('text-sm', 'font-bold')).toBe(false)
  })

  it('toggles a class on and off', () => {
    expect(toggleClassStr('', 'italic', null)).toBe('italic')
    expect(toggleClassStr('italic', 'italic', null)).toBe('')
  })

  it('keeps text color separate from text alignment and font size', () => {
    let cls = 'text-center text-red-500 text-sm'
    cls = toggleClassStr(cls, 'text-blue-500', EXCLUSIVE_GROUPS['text-color'])
    expect(cls).toContain('text-blue-500')
    expect(cls).not.toContain('text-red-500')
    expect(cls).toContain('text-center')
    expect(cls).toContain('text-sm')

    cls = toggleClassStr(cls, 'text-left', EXCLUSIVE_GROUPS['text-align'])
    expect(cls).toContain('text-left')
    expect(cls).not.toContain('text-center')
    expect(cls).toContain('text-blue-500')

    cls = toggleClassStr(cls, 'text-xl', EXCLUSIVE_GROUPS['font-size'])
    expect(cls).toContain('text-xl')
    expect(cls).not.toContain('text-sm')
    expect(cls).toContain('text-blue-500')
  })

  it('handles basic and palette text colors in the same exclusive group', () => {
    let cls = toggleClassStr('text-red-500', 'text-white', EXCLUSIVE_GROUPS['text-color'])
    expect(cls).toBe('text-white')
    cls = toggleClassStr(cls, 'text-white', EXCLUSIVE_GROUPS['text-color'])
    expect(cls).toBe('')
  })

  it('keeps padding groups independent', () => {
    let cls = 'p-4 px-2 py-6'
    cls = toggleClassStr(cls, 'p-8', EXCLUSIVE_GROUPS.p)
    expect(cls).toContain('p-8')
    expect(cls).not.toMatch(/\bp-4\b/)
    expect(cls).toContain('px-2')
    expect(cls).toContain('py-6')
  })

  it('toggles exclusive font families and radii', () => {
    let cls = 'font-inter font-bold'
    cls = toggleClassStr(cls, 'font-poppins', EXCLUSIVE_GROUPS['font-family'])
    expect(cls).toContain('font-poppins')
    expect(cls).not.toContain('font-inter')
    expect(cls).toContain('font-bold')

    cls = toggleClassStr('rounded-lg shadow-sm', 'rounded-2xl', EXCLUSIVE_GROUPS.radius)
    expect(cls).toContain('rounded-2xl')
    expect(cls).not.toContain('rounded-lg')
    expect(cls).toContain('shadow-sm')
  })

  it('adds and removes classes idempotently', () => {
    expect(addClass('p-4', 'p-4')).toBe('p-4')
    expect(addClass('p-4', 'm-2')).toBe('p-4 m-2')
    expect(removeClass('p-4 m-2', 'p-4')).toBe('m-2')
  })
})
