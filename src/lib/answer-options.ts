export function optionLabel(index: number): string {
  let label = ''
  for (let n = index + 1; n > 0; n = Math.floor((n - 1) / 26)) {
    label = String.fromCharCode(65 + ((n - 1) % 26)) + label
  }
  return label
}

export function optionShortcut(key: string, count: number): number | undefined {
  if (!/^[0-9]$/.test(key)) return
  const index = key === '0' ? 9 : Number(key) - 1
  return index < count ? index : undefined
}
