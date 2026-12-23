import { getContext, setContext } from "svelte";
import * as defaults from "./messages.js";

/** Functions corresponding to the integrated English message catalog. */
export type XvelteMessages = typeof defaults;

export type LocalizationOptions = {
	readonly locale?: string;
	readonly messages?: Partial<XvelteMessages>;
};

export type Localization = {
	readonly locale: string;
	readonly messages: XvelteMessages;
};

const key = Symbol("xvelte-localization");
const fallback: Localization = { locale: "en", messages: defaults };

/** Provides reactive localization for descendants of the current application root. */
export function setLocalization(options: LocalizationOptions): Localization {
	const messages = new Proxy(
		{ ...defaults },
		{
			get(target, property: keyof XvelteMessages) {
				return options.messages?.[property] ?? target[property];
			}
		}
	);
	return setContext(key, {
		get locale() {
			return options.locale ?? "en";
		},
		messages
	});
}

/** Reads the nearest localization provider during component initialization. */
export function getLocalization(): Localization {
	return getContext<Localization | undefined>(key) ?? fallback;
}
