# drawing
# Simple Wave Illusion (Blot Generative Art)

## Overview

This is a minimal generative art script designed for Blot that creates a simple optical wave illusion using sine and cosine interference patterns.

The output looks like flowing vertical wave lines that create a subtle sense of motion and depth.

---

## Concept

The design is based on a basic mathematical interference field:

* Horizontal influence: `sin(x)`
* Vertical influence: `cos(y)`

These combine to create smooth distortions in straight lines, producing an optical shimmer effect.

---

## How it works

1. A grid of vertical lines is generated across the canvas.
2. Each point on a line is shifted horizontally based on a wave function.
3. The shifted points are connected using a smooth curve (NURBS).
4. The result is a flowing interference pattern.

---

## Parameters

### Canvas

* Width: 150
* Height: 150

### STEP

Controls spacing between lines:

* Smaller value → denser pattern
* Larger value → more open pattern

Default:

```
STEP = 8
```

---

## Core Function

```
field(x, y) = sin(x * 0.05) + cos(y * 0.05)
```

This function creates the wave distortion used to shift each line.

---

## Visual Effect

* Optical wave distortion
* Heat shimmer / ripple illusion
* Moiré-like movement sensation

---

## Blot Safety Notes

* No overlapping excessive strokes
* Low curve density (safe for paper)
* No fills used
* Lightweight computation

---

## Variations You Can Try

* Increase STEP for simpler patterns
* Change `0.05` frequency for tighter or wider waves
* Add randomness to shift direction for more chaos

Example:

```
Math.sin(x * 0.08)
Math.cos(y * 0.03)
```

---

## Summary

This is a lightweight generative system that demonstrates how simple trigonometric functions can create visually engaging optical illusions with minimal code.
