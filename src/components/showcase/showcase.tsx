import {
	type Component,
	type PropsOf,
	component$,
	useSignal,
	useTask$,
} from "@qwik.dev/core";

import { useLocation } from "@qwik.dev/router";

type ShowcaseProps = PropsOf<"div"> & {
	name?: string;
};

// biome-ignore lint/suspicious/noExplicitAny: <explanation>
export const metaGlobComponents: Record<string, any> = import.meta.glob(
	"/src/routes/**/**/examples/*.tsx",
	{
		import: "default",
		eager: false,
	},
);

// biome-ignore lint/suspicious/noExplicitAny: <explanation>
export const rawComponents: Record<string, any> = import.meta.glob(
	"/src/routes/**/**/examples/*.tsx",
	{
		query: "raw",
		import: "default",
		eager: false,
	},
);

export const Showcase = component$<ShowcaseProps>(({ name }) => {
	const location = useLocation();
	const componentPath = `/src/routes${location.url.pathname}examples/${name}.tsx`;

	// biome-ignore lint/suspicious/noExplicitAny: <explanation>
	const MetaGlobComponentSig = useSignal<Component<any>>();
	const componentCodeSig = useSignal<string>();

	useTask$(async () => {
		try {
			MetaGlobComponentSig.value = await metaGlobComponents[componentPath]();
			componentCodeSig.value = await rawComponents[componentPath]();
		} catch (e) {
			console.error(e);
			throw new Error(`Unable to load path ${componentPath}`);
		}
	});

	return (
		<section class={"flex flex-col items-center py-12 px-6 *:flex-wrap"}>
			{MetaGlobComponentSig.value && <MetaGlobComponentSig.value />}
		</section>
	);
});
