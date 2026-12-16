---
format: mmp240-design-system
version: 1
project: 4
name: NYC Café Guide Design System
settings:
  bodyFont: Figtree
  headingFont: Fraunces
  bodyWeight: '400'
  headingWeight: '700'
  minWidth: '320'
  rootSize: '16'
  typeScale: '1.2'
  maxWidth: '1200'
  wideRootSize: '18'
  wideTypeScale: '1.333'
  lineHeight: '1.5'
  headingLineHeight: '1.15'
  h1: xxxl
  h2: xxl
  h3: xl
  h4: lg
  h5: md
  h6: sm
  role-primary-background: '@neutral-seed'
  role-primary-text: '@primary-seed'
  role-alternate-background: '@secondary-seed'
  role-alternate-text: greyscale-700
  space: '4'
  pageWidth: '1120'
  gridGap: '4'
  contentPadding: '4'
  sectionSpacing: '8'
  wideContentPadding: '8'
  wideSectionSpacing: '16'
  useShadow: false
  shadowPreset: light
  shadowValue: rgba(149, 157, 165, 0.2) 0px 8px 24px
  useBorder: true
  borderWidth: '1'
  borderStyle: solid
  role-card-border: neutral-400
  useRadius: false
  radiusSmall: '8'
  radiusLarge: '16'
  iconLibrary: none
  iconName: ''
  iconUrl: ''
  role-action: '@action-seed'
  role-action-hover: action-600
  role-alternate-action: action-600
  role-alternate-action-hover: action-700
  role-focus-ring: primary-600
  role-button-background: '@action-seed'
  role-button-text: greyscale-100
  role-button-hover-background: action-600
  role-button-hover-text: greyscale-100
  role-nav-background: '@primary-background'
  role-nav-text: '@action'
  role-nav-hover: '@action-hover'
  role-nav-current: neutral-700
  role-card-background: neutral-100
  role-card-text: primary-600
  role-icon-color: '@primary-text'
seeds:
  - name: primary
    value: '#3E3028'
  - name: secondary
    value: '#E5D5C1'
  - name: action
    value: '#79513A'
  - name: accent
    value: '#C69B78'
  - name: neutral
    value: '#F7F5F2'
  - name: brand
    value: '#718263'
shades:
  - name: primary
    values:
      - step: 100
        value: '#EFE2DA'
      - step: 200
        value: '#C8BBB3'
      - step: 300
        value: '#A3958D'
      - step: 400
        value: '#80726A'
      - step: 500
        value: '#5E5048'
      - step: 600
        value: '#3E3028'
      - step: 700
        value: '#352821'
      - step: 800
        value: '#2D2019'
      - step: 900
        value: '#241912'
  - name: secondary
    values:
      - step: 100
        value: '#F3E7D9'
      - step: 200
        value: '#E5D5C1'
      - step: 300
        value: '#CCBDA9'
      - step: 400
        value: '#B4A592'
      - step: 500
        value: '#9C8E7C'
      - step: 600
        value: '#857766'
      - step: 700
        value: '#6E6151'
      - step: 800
        value: '#594C3D'
      - step: 900
        value: '#44382A'
  - name: action
    values:
      - step: 100
        value: '#FEDDCA'
      - step: 200
        value: '#DCB8A4'
      - step: 300
        value: '#BA947F'
      - step: 400
        value: '#99725C'
      - step: 500
        value: '#79513A'
      - step: 600
        value: '#6E4831'
      - step: 700
        value: '#633E29'
      - step: 800
        value: '#583521'
      - step: 900
        value: '#4D2C19'
  - name: accent
    values:
      - step: 100
        value: '#FEDEC4'
      - step: 200
        value: '#E2BC9E'
      - step: 300
        value: '#C69B78'
      - step: 400
        value: '#B28866'
      - step: 500
        value: '#9E7655'
      - step: 600
        value: '#8A6445'
      - step: 700
        value: '#775334'
      - step: 800
        value: '#644224'
      - step: 900
        value: '#523215'
  - name: neutral
    values:
      - step: 100
        value: '#F7F5F2'
      - step: 200
        value: '#DDDBD8'
      - step: 300
        value: '#C4C2BF'
      - step: 400
        value: '#ACAAA7'
      - step: 500
        value: '#94928F'
      - step: 600
        value: '#7C7B78'
      - step: 700
        value: '#666462'
      - step: 800
        value: '#504F4D'
      - step: 900
        value: '#3C3A38'
  - name: brand
    values:
      - step: 100
        value: '#DCEAD2'
      - step: 200
        value: '#B7C6AB'
      - step: 300
        value: '#93A386'
      - step: 400
        value: '#718263'
      - step: 500
        value: '#647456'
      - step: 600
        value: '#57664A'
      - step: 700
        value: '#4A593E'
      - step: 800
        value: '#3E4C32'
      - step: 900
        value: '#323F26'
additional_colors:
  - name: kawaii-pink
    value: '#F6C9D5'
  - name: kawaii-yellow
    value: '#F8E9A9'
  - name: cozy-caramel
    value: '#C69B78'
  - name: french-taupe
    value: '#A99A83'
  - name: latin-terracotta
    value: '#B65F43'
  - name: american-navy
    value: '#354C62'
  - name: kawaii-lavender
    value: '#C9B6E8'
  - name: teddy-bear-brown
    value: '#79513A'
---

# Design system

## Overview

A warm, welcoming, and modern design system for NYC Café Guide, a website that helps visitors discover cafés throughout New York City based on atmosphere, style, culture, and location. The design uses elegant headings, readable typography, warm neutral colors, and organized layouts. The overall style is inviting, stylish, and simple, allowing visitors to explore different café categories without unnecessary clutter.

## Colors

The color palette for NYC Café Guide is inspired by the warmth, comfort, and personality of New York City's café culture. Warm cream, chocolate brown, and earthy tones create a welcoming foundation, while soft lavender, blush pink, caramel, terracotta, and muted navy add variety and character. Each café category has its own subtle color accents, allowing the website to feel playful, stylish, and diverse while maintaining a cohesive editorial design.

## Typography



## Layout



## Responsive layout



## Elevation and Depth



## Interaction, components and icons



## Component notes



## Icon usage


