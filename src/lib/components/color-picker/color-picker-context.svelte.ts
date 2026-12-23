import { createContext, untrack } from "svelte";

import { formatOutput, parseColor } from "./color-picker-color.js";

export type ColorFormat = "hex" | "rgb" | "hsl" | "oklch";
export type ColorChannels = { h: number; s: number; v: number; a: number };

/** Reactive configuration supplied by the root. */
export type ColorPickerContextOptions = {
	value: string;
	readonly allowOpacity: boolean;
	readonly defaultFormat: ColorFormat;
	readonly formats: readonly ColorFormat[];
};

/** Restricts a channel to its supported range, preserving the previous value for invalid numbers. */
function clamp(value: number, min: number, max: number, fallback: number): number {
	return Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : fallback;
}

/** Determines the syntax of a parsed color. */
function colorFormat(value: string): ColorFormat {
	const text = value.trim().toLowerCase();
	if (text.startsWith("rgb")) return "rgb";
	if (text.startsWith("hsl")) return "hsl";
	if (text.startsWith("oklch")) return "oklch";
	return "hex";
}

/** Shared color state for visual controls and arbitrary application inputs. */
export class ColorPickerContext {
	#channels = $state<ColorChannels>({ h: 0, s: 0, v: 0, a: 1 });
	#format = $state<ColorFormat>("hex");
	#color = $state("");
	#draft = $state("");
	#lastExternal: string | undefined;

	constructor(private readonly options: ColorPickerContextOptions) {
		untrack(() => {
			this.#format = this.formats.includes(options.defaultFormat) ? options.defaultFormat : this.formats[0];
			this.#readColor(options.value);
		});

		$effect(() => {
			const incoming = options.value;
			const formats = [...this.formats];
			const allowOpacity = options.allowOpacity;
			untrack(() => {
				const nextFormat = formats.includes(this.#format) ? this.#format : formats[0];
				const formatChanged = nextFormat !== this.#format;
				this.#format = nextFormat;
				if (incoming !== this.#lastExternal) {
					this.#readColor(incoming);
					this.#publish(this.#color);
				} else if (formatChanged || (!allowOpacity && this.#channels.a !== 1)) {
					this.#channels.a = allowOpacity ? this.#channels.a : 1;
					this.#publish(this.#serialize());
				}
			});
		});
	}

	get channels(): Readonly<ColorChannels> {
		return this.#channels;
	}

	/** Editable color text. Incomplete input is retained until a valid color can be parsed. */
	get value(): string {
		return this.#draft;
	}
	set value(value: string) {
		this.#draft = value;
		if (this.#accept(value)) this.#publish(this.#color);
	}

	/** Last accepted CSS color, also supplied to the root's bound value. */
	get color(): string {
		return this.#color;
	}

	get format(): ColorFormat {
		return this.#format;
	}
	set format(value: string | undefined) {
		const next = this.formats.find((format) => format === value);
		if (next && next !== this.#format) {
			this.#format = next;
			this.#publish(this.#serialize());
		}
	}

	get formats(): readonly ColorFormat[] {
		return this.options.formats.length ? this.options.formats : [this.options.defaultFormat];
	}

	get allowOpacity(): boolean {
		return this.options.allowOpacity;
	}

	get hue(): number {
		return this.#channels.h;
	}
	set hue(value: number) {
		this.setChannels({ h: value });
	}

	/** Opacity in the 0–100 range used by sliders and numeric inputs. */
	get opacity(): number {
		return Math.round(this.#channels.a * 100);
	}
	set opacity(value: number | undefined) {
		if (value !== undefined && Number.isFinite(value)) this.setChannels({ a: value / 100 });
	}

	/** Opaque color used for the opacity slider's gradient. */
	get opaqueColor(): string {
		const { h, s, v } = this.#channels;
		return formatOutput(h, s, v, 1, "hex");
	}

	/** Updates the supplied HSVA channels and publishes the selected output format. */
	setChannels(channels: Partial<ColorChannels>): void {
		const previous = this.#channels;
		this.#channels = {
			h: clamp(channels.h ?? previous.h, 0, 360, previous.h),
			s: clamp(channels.s ?? previous.s, 0, 100, previous.s),
			v: clamp(channels.v ?? previous.v, 0, 100, previous.v),
			a: this.allowOpacity ? clamp(channels.a ?? previous.a, 0, 1, previous.a) : 1
		};
		this.#publish(this.#serialize());
	}

	/** Attempts to apply a color string; invalid text leaves the selected color unchanged. */
	setValue(value: string): boolean {
		if (!this.#accept(value)) return false;
		this.#publish(this.#color);
		return true;
	}

	/** Restores the input text to the accepted color, for example on blur. */
	commitValue(): void {
		this.#draft = this.#color;
	}

	#serialize(): string {
		const { h, s, v, a } = this.#channels;
		return formatOutput(h, s, v, this.allowOpacity ? a : 1, this.#format);
	}

	#accept(value: string): boolean {
		const parsed = parseColor(value);
		if (!parsed) return false;
		this.#channels = { ...parsed, a: this.allowOpacity ? parsed.a : 1 };
		// Keep the original precision of accepted colors in the selected syntax.
		this.#color = colorFormat(value) === this.#format && (this.allowOpacity || parsed.a === 1) ? value.trim() : this.#serialize();
		return true;
	}

	#readColor(value: string): void {
		if (!this.#accept(value)) this.#color = this.#serialize();
		this.#draft = this.#color;
	}

	#publish(value: string): void {
		this.#color = value;
		this.#draft = value;
		this.#lastExternal = value;
		if (this.options.value !== value) this.options.value = value;
	}
}

const [getColorPickerContext, provideColorPickerContext] = createContext<ColorPickerContext>();

/** Creates and supplies the state for one Color Picker root. */
export function setColorPickerContext(options: ColorPickerContextOptions): ColorPickerContext {
	return provideColorPickerContext(new ColorPickerContext(options));
}

export { getColorPickerContext };
