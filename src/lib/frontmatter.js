import { load as loadYaml } from 'js-yaml'

// Browser-safe frontmatter parser: "---\nyaml\n---\nmarkdown body"
export function parseFrontmatter(raw) {
  const m = /^﻿?---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw)
  if (!m) return { data: {}, body: raw }
  let data = {}
  try {
    data = loadYaml(m[1]) || {}
  } catch (e) {
    console.warn('Invalid frontmatter', e.message)
  }
  return { data, body: m[2] }
}
