import type { ColorFormat } from "./color-picker-context.svelte.js";

const numericChannel = /^([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)(%)?$/i;

/** Parses a CSS numeric channel, including percentages and missing channels. */
function parseChannel(token: string, percentScale: number): number {
	if (token === "none") return 0;
	const match = numericChannel.exec(token);
	if (!match) return NaN;
	const value = Number(match[1]);
	return match[2] ? (value * percentScale) / 100 : value;
}

/** Converts CSS hue angles to degrees. */
function parseHue(token: string): number {
	if (token === "none") return 0;
	const match = /^([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)(deg|grad|rad|turn)?$/i.exec(token);
	if (!match) return NaN;
	const scale = match[2] === "turn" ? 360 : match[2] === "rad" ? 180 / Math.PI : match[2] === "grad" ? 0.9 : 1;
	return (((Number(match[1]) * scale) % 360) + 360) % 360;
}

/** Splits complete CSS color functions into channels and an optional alpha value. */
function parseFunction(value: string) {
	const match = /^(rgba?|hsla?|oklch)\(([^()]+)\)$/.exec(value);
	if (!match) return null;
	const [, name, body] = match;
	let channels: string[];
	let alpha = "1";
	if (body.includes(",")) {
		if (name === "oklch" || body.includes("/")) return null;
		const parts = body.split(",").map((part) => part.trim());
		if (parts.length === 4) alpha = parts.pop()!;
		channels = parts;
	} else {
		const parts = body.split("/").map((part) => part.trim());
		if (parts.length > 2) return null;
		channels = parts[0].split(/\s+/);
		if (parts.length === 2) alpha = parts[1];
	}
	if (channels.length !== 3) return null;
	const opacity = parseChannel(alpha, 1);
	if (!Number.isFinite(opacity)) return null;
	return { name, channels, alpha: Math.max(0, Math.min(1, opacity)) };
}

/**
 * Parses supported CSS color syntaxes into the picker's shared HSVA representation.
 *
 * @param str - Hex, RGB, HSL, or OKLCH color string.
 */
export function parseColor(str: string) {
	str = str.trim().toLowerCase();
	if (str.startsWith("#")) {
		const hex = str.replace("#", "");
		if (!/^(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.test(hex)) return null;
		let r = 0,
			g = 0,
			b = 0,
			alpha = 1;
		if (hex.length === 3 || hex.length === 4) {
			r = parseInt(hex[0] + hex[0], 16);
			g = parseInt(hex[1] + hex[1], 16);
			b = parseInt(hex[2] + hex[2], 16);
			if (hex.length === 4) alpha = parseInt(hex[3] + hex[3], 16) / 255;
		} else if (hex.length === 6) {
			r = parseInt(hex.substring(0, 2), 16);
			g = parseInt(hex.substring(2, 4), 16);
			b = parseInt(hex.substring(4, 6), 16);
		} else if (hex.length === 8) {
			r = parseInt(hex.substring(0, 2), 16);
			g = parseInt(hex.substring(2, 4), 16);
			b = parseInt(hex.substring(4, 6), 16);
			alpha = parseInt(hex.substring(6, 8), 16) / 255;
		}
		return { ...rgbToHsv(r, g, b), a: alpha };
	}
	const parsed = parseFunction(str);
	if (!parsed) return null;
	const { name, channels, alpha: a } = parsed;
	if (name.startsWith("rgb")) {
		const values = channels.map((channel) => Math.min(255, Math.max(0, parseChannel(channel, 255))));
		return values.every(Number.isFinite) ? { ...rgbToHsv(values[0], values[1], values[2]), a } : null;
	}
	if (name.startsWith("hsl")) {
		const h = parseHue(channels[0]);
		const sNorm = Math.min(1, Math.max(0, parseChannel(channels[1], 100) / 100));
		const lNorm = Math.min(1, Math.max(0, parseChannel(channels[2], 100) / 100));
		if (![h, sNorm, lNorm].every(Number.isFinite)) return null;
		const vNorm = lNorm + sNorm * Math.min(lNorm, 1 - lNorm);
		const sHsv = vNorm === 0 ? 0 : 2 * (1 - lNorm / vNorm);
		return { h, s: sHsv * 100, v: vNorm * 100, a };
	}
	const l = Math.min(1, Math.max(0, parseChannel(channels[0], 1)));
	const c = Math.max(0, parseChannel(channels[1], 0.4));
	const h = parseHue(channels[2]);
	if (![l, c, h].every(Number.isFinite)) return null;
	const rgb = oklchToRgb(l, c, h);
	return { ...rgbToHsv(rgb.r, rgb.g, rgb.b), a };
}

/**
 * @param h - Hue in degrees.
 * @param s - HSV saturation percentage.
 * @param v - HSV brightness percentage.
 * @param a - Alpha between 0 and 1.
 * @param format - CSS syntax to produce.
 */
export function formatOutput(h: number, s: number, v: number, a: number, format: ColorFormat): string {
	if (format === "hex") return hsvToHex(h, s, v, a);
	if (format === "rgb") return hsvToRgbString(h, s, v, a);
	if (format === "hsl") return hsvToHslString(h, s, v, a);
	if (format === "oklch") return hsvToOklchString(h, s, v, a);
	return "";
}

/**
 * Converts RGB bytes into HSV channels.
 *
 * @param r - Red byte.
 * @param g - Green byte.
 * @param b - Blue byte.
 */
function rgbToHsv(r: number, g: number, b: number) {
	r /= 255;
	g /= 255;
	b /= 255;
	const max = Math.max(r, g, b),
		min = Math.min(r, g, b);
	let h = 0;
	const s = max === 0 ? 0 : (max - min) / max;
	const v = max;
	const d = max - min;
	if (max !== min) {
		switch (max) {
			case r:
				h = (g - b) / d + (g < b ? 6 : 0);
				break;
			case g:
				h = (b - r) / d + 2;
				break;
			case b:
				h = (r - g) / d + 4;
				break;
		}
		h /= 6;
	}
	return { h: h * 360, s: s * 100, v: v * 100 };
}

/**
 * Converts HSV channels into RGB bytes.
 *
 * @param h - Hue in degrees.
 * @param s - Saturation percentage.
 * @param v - Brightness percentage.
 */
function hsvToRgb(h: number, s: number, v: number) {
	const sNorm = s / 100,
		vNorm = v / 100;
	let r = 0,
		g = 0,
		b = 0;
	const i = Math.floor(h / 60),
		f = h / 60 - i,
		p = vNorm * (1 - sNorm),
		q = vNorm * (1 - f * sNorm),
		t = vNorm * (1 - (1 - f) * sNorm);
	switch (i % 6) {
		case 0:
			r = vNorm;
			g = t;
			b = p;
			break;
		case 1:
			r = q;
			g = vNorm;
			b = p;
			break;
		case 2:
			r = p;
			g = vNorm;
			b = t;
			break;
		case 3:
			r = p;
			g = q;
			b = vNorm;
			break;
		case 4:
			r = t;
			g = p;
			b = vNorm;
			break;
		case 5:
			r = vNorm;
			g = p;
			b = q;
			break;
	}
	return { r: Math.round(r * 255), g: Math.round(g * 255), b: Math.round(b * 255) };
}

/**
 * Converts HSVA channels into a CSS OKLCH string.
 *
 * @param h - Hue in degrees.
 * @param s - Saturation percentage.
 * @param v - Brightness percentage.
 * @param a - Alpha between 0 and 1.
 */
function hsvToOklchString(h: number, s: number, v: number, a: number) {
	const rgb = hsvToRgb(h, s, v);
	const oklch = rgbToOklch(rgb.r, rgb.g, rgb.b);
	const L = (oklch.l * 100).toFixed(1) + "%";
	const C = oklch.c.toFixed(3);
	const H = (oklch.h || 0).toFixed(1);

	if (a < 1) return `oklch(${L} ${C} ${H} / ${parseFloat(a.toFixed(2))})`;
	return `oklch(${L} ${C} ${H})`;
}

/**
 * Converts gamma-encoded RGB bytes through linear RGB and Oklab into OKLCH channels.
 *
 * @param r - Red byte.
 * @param g - Green byte.
 * @param b - Blue byte.
 */
function rgbToOklch(r: number, g: number, b: number) {
	r /= 255;
	g /= 255;
	b /= 255;
	r = r > 0.04045 ? Math.pow((r + 0.055) / 1.055, 2.4) : r / 12.92;
	g = g > 0.04045 ? Math.pow((g + 0.055) / 1.055, 2.4) : g / 12.92;
	b = b > 0.04045 ? Math.pow((b + 0.055) / 1.055, 2.4) : b / 12.92;

	const l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b;
	const m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b;
	const s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b;

	const l_ = Math.cbrt(l),
		m_ = Math.cbrt(m),
		s_ = Math.cbrt(s);

	const L = 0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_;
	const A = 1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_;
	const B = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_;

	const C = Math.sqrt(A * A + B * B);
	let H = (Math.atan2(B, A) * 180) / Math.PI;
	if (H < 0) H += 360;

	return { l: L, c: C, h: H };
}

/**
 * Converts OKLCH channels into clamped, gamma-encoded RGB bytes.
 *
 * @param l - Perceptual lightness between 0 and 1.
 * @param c - Chroma.
 * @param h - Hue in degrees.
 */
function oklchToRgb(l: number, c: number, h: number) {
	const hRad = h * (Math.PI / 180);
	const A = c * Math.cos(hRad);
	const B = c * Math.sin(hRad);
	const L = l;

	const l_ = L + 0.3963377774 * A + 0.2158037573 * B;
	const m_ = L - 0.1055613458 * A - 0.0638541728 * B;
	const s_ = L - 0.0894841775 * A - 1.291485548 * B;

	const lLin = l_ * l_ * l_;
	const mLin = m_ * m_ * m_;
	const sLin = s_ * s_ * s_;

	let r = +4.0767416621 * lLin - 3.3077115913 * mLin + 0.2309699292 * sLin;
	let g = -1.2684380046 * lLin + 2.6097574011 * mLin - 0.3413193965 * sLin;
	let b = -0.0041960863 * lLin - 0.7034186147 * mLin + 1.707614701 * sLin;

	r = r >= 0.0031308 ? 1.055 * Math.pow(r, 1.0 / 2.4) - 0.055 : 12.92 * r;
	g = g >= 0.0031308 ? 1.055 * Math.pow(g, 1.0 / 2.4) - 0.055 : 12.92 * g;
	b = b >= 0.0031308 ? 1.055 * Math.pow(b, 1.0 / 2.4) - 0.055 : 12.92 * b;

	r = Math.min(Math.max(0, r), 1) * 255;
	g = Math.min(Math.max(0, g), 1) * 255;
	b = Math.min(Math.max(0, b), 1) * 255;
	return { r, g, b };
}

/**
 * Converts HSVA channels into uppercase hexadecimal notation.
 *
 * @param h - Hue in degrees.
 * @param s - Saturation percentage.
 * @param v - Brightness percentage.
 * @param a - Alpha between 0 and 1.
 */
function hsvToHex(h: number, s: number, v: number, a: number) {
	const { r, g, b } = hsvToRgb(h, s, v);
	/** @param x - Integer channel converted to a two-character hexadecimal pair. */
	const toHex = (x: number) => {
		const hex = x.toString(16);
		return hex.length === 1 ? "0" + hex : hex;
	};
	let hex = `#${toHex(r)}${toHex(g)}${toHex(b)}`;
	if (a < 1) hex += toHex(Math.round(a * 255));
	return hex.toUpperCase();
}

/**
 * Converts HSVA channels into CSS RGB or RGBA notation.
 *
 * @param h - Hue in degrees.
 * @param s - Saturation percentage.
 * @param v - Brightness percentage.
 * @param a - Alpha between 0 and 1.
 */
function hsvToRgbString(h: number, s: number, v: number, a: number) {
	const { r, g, b } = hsvToRgb(h, s, v);
	if (a < 1) return `rgba(${r}, ${g}, ${b}, ${parseFloat(a.toFixed(2))})`;
	return `rgb(${r}, ${g}, ${b})`;
}

/**
 * Converts HSVA channels into CSS HSL or HSLA notation.
 *
 * @param h - Hue in degrees.
 * @param s - HSV saturation percentage.
 * @param v - HSV brightness percentage.
 * @param a - Alpha between 0 and 1.
 */
function hsvToHslString(h: number, s: number, v: number, a: number) {
	const sNorm = s / 100,
		vNorm = v / 100;
	const l = ((2 - sNorm) * vNorm) / 2;
	const sHsl = l && l < 1 ? (sNorm * vNorm) / (l < 0.5 ? l * 2 : 2 - l * 2) : sNorm;
	if (a < 1) return `hsla(${Math.round(h)}, ${Math.round(sHsl * 100)}%, ${Math.round(l * 100)}%, ${parseFloat(a.toFixed(2))})`;
	return `hsl(${Math.round(h)}, ${Math.round(sHsl * 100)}%, ${Math.round(l * 100)}%)`;
}
