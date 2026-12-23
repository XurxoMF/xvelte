import { createContext } from "svelte";

export type ColorFormat = "hex" | "rgb" | "hsl" | "oklch";
export type ColorChannels = { h: number; s: number; v: number; a: number };

/** Reactive color state shared by the composed controls. */
export type ColorPickerContext = {
	readonly channels: ColorChannels;
	readonly value: string;
	readonly format: ColorFormat;
	readonly formats: readonly ColorFormat[];
	readonly allowOpacity: boolean;
	setChannels(channels: Partial<ColorChannels>): void;
	setFormat(format: ColorFormat): void;
	setValue(value: string): boolean;
};

export const [getColorPickerContext, setColorPickerContext] = createContext<ColorPickerContext>();
