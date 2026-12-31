import themeCss from './theme.css?raw'

const TEXT_MINIMUM = 4.5
const GRAPHIC_MINIMUM = 3
const HEX_RADIX = 16
const BYTE_MAX = 255
const LINEAR_THRESHOLD = 0.04045
const LINEAR_DIVISOR = 12.92
const GAMMA_OFFSET = 0.055
const GAMMA_DIVISOR = 1.055
const GAMMA_EXPONENT = 2.4
const RED_WEIGHT = 0.2126
const GREEN_WEIGHT = 0.7152
const BLUE_WEIGHT = 0.0722
const LUMINANCE_OFFSET = 0.05

const SURFACES = ['canvas', 'surface', 'surface-muted'] as const
const TEXT_COLORS = ['fg', 'fg-muted', 'accent', 'success', 'warning', 'danger'] as const
const ON_SUBTLE_COLORS = ['fg', 'fg-muted', 'accent'] as const
const FILLS_WITH_ON_ACCENT = ['accent', 'accent-hover'] as const
const GRAPHIC_COLORS = ['line-strong', 'accent'] as const

type Palette = ReadonlyMap<string, string>

function readColors(css: string, opening: RegExp): Palette {
  const body = opening.exec(css)?.groups?.['body'] ?? ''
  const colors = new Map<string, string>()
  for (const match of body.matchAll(/--color-(?<name>[a-z-]+):\s*(?<hex>#[0-9a-f]{6});/gu)) {
    colors.set(match.groups?.['name'] ?? '', match.groups?.['hex'] ?? '')
  }
  return colors
}

const light = readColors(themeCss, /@theme static \{(?<body>[^}]*)\}/u)
const darkOverrides = readColors(themeCss, /\[data-theme='dark'\] \{(?<body>[^}]*)\}/u)
const palettes = {
  dark: new Map([...light, ...darkOverrides]),
  light,
}

function linearChannel(pair: string): number {
  const value = Number.parseInt(pair, HEX_RADIX) / BYTE_MAX
  return value <= LINEAR_THRESHOLD
    ? value / LINEAR_DIVISOR
    : ((value + GAMMA_OFFSET) / GAMMA_DIVISOR) ** GAMMA_EXPONENT
}

function luminance(hex: string): number {
  const {
    red = '',
    green = '',
    blue = '',
  } = /^#(?<red>[0-9a-f]{2})(?<green>[0-9a-f]{2})(?<blue>[0-9a-f]{2})$/u.exec(hex)?.groups ?? {}
  return (
    RED_WEIGHT * linearChannel(red) +
    GREEN_WEIGHT * linearChannel(green) +
    BLUE_WEIGHT * linearChannel(blue)
  )
}

function contrast(palette: Palette, first: string, second: string): number {
  const firstLuminance = luminance(palette.get(first) ?? '#000000')
  const secondLuminance = luminance(palette.get(second) ?? '#000000')
  return (
    (Math.max(firstLuminance, secondLuminance) + LUMINANCE_OFFSET) /
    (Math.min(firstLuminance, secondLuminance) + LUMINANCE_OFFSET)
  )
}

describe('theme', () => {
  it('overrides every color in the dark theme', () => {
    expect.hasAssertions()

    expect([...darkOverrides.keys()].toSorted()).toStrictEqual([...light.keys()].toSorted())
  })

  describe.each(Object.entries(palettes))('%s theme', (_name, palette) => {
    it.each(TEXT_COLORS.flatMap((text) => SURFACES.map((surface) => [text, surface] as const)))(
      'keeps %s readable on %s',
      (text, surface) => {
        expect.hasAssertions()

        expect(contrast(palette, text, surface)).toBeGreaterThanOrEqual(TEXT_MINIMUM)
      },
    )

    it.each(ON_SUBTLE_COLORS)('keeps %s readable on accent-subtle', (text) => {
      expect.hasAssertions()

      expect(contrast(palette, text, 'accent-subtle')).toBeGreaterThanOrEqual(TEXT_MINIMUM)
    })

    it.each(FILLS_WITH_ON_ACCENT)('keeps on-accent readable on %s', (fill) => {
      expect.hasAssertions()

      expect(contrast(palette, 'on-accent', fill)).toBeGreaterThanOrEqual(TEXT_MINIMUM)
    })

    it('keeps surface readable on danger', () => {
      expect.hasAssertions()

      expect(contrast(palette, 'surface', 'danger')).toBeGreaterThanOrEqual(TEXT_MINIMUM)
    })

    it.each(GRAPHIC_COLORS)('keeps %s visible on surface', (graphic) => {
      expect.hasAssertions()

      expect(contrast(palette, graphic, 'surface')).toBeGreaterThanOrEqual(GRAPHIC_MINIMUM)
    })
  })
})
