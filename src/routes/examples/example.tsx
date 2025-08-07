import { $, component$, useSignal } from "@qwik.dev/core";

export default component$(() => {
	const isError = useSignal(false);
	const handleSubmit$ = $((e: SubmitEvent) => {
		const form = e.target as HTMLFormElement;
		if (!form.checkValidity()) {
			console.log("Form submitted with error");
			isError.value = true;
		} else {
			isError.value = false;
			console.log("Form submitted successfully");
		}
	});

	return (
		<form preventdefault:submit noValidate onSubmit$={handleSubmit$}>
			<input tabIndex={-1} required={true} name="subscription" />

			{isError.value && <div>Please select a subscription plan</div>}

			<button type="submit">Subscribe</button>
		</form>
	);
});
