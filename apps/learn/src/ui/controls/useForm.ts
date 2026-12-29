import { type FormEvent, useEffect, useRef, useState } from "react";
import { Refused } from "../../lib/account";
import { bi } from "../../lib/lang";

/** Complaints by the name of the field. "form" is about all of it. */
export type Errors = Record<string, string | undefined>;
const noServer = () => bi("Servernya nggak menjawab. Isianmu masih ada, coba lagi sebentar.", "The server didn't answer. Your input is still here. Try again in a moment.");
const busyMsg = () => bi("Kebanyakan percobaan. Tunggu beberapa menit, lalu coba lagi.", "Too many attempts. Wait a few minutes, then try again.");

/** A named field error replaces the general one. */
const clean = (errors: Errors): Errors => (Object.keys(errors).length ? { form: undefined, ...errors } : {});

/** Synchronous lock so rapid clicks/Enters before React re-renders still run send only once. */
export function createSubmitGuard() {
  let pending = false;
  return {
    isPending: () => pending,
    async run(task: () => Promise<void>) {
      if (pending) return false;
      pending = true;
      try {
        await task();
        return true;
      } finally {
        pending = false;
      }
    },
  };
}

/** Checks what was typed, sends it once, and puts each complaint under the field it is about. */
export function useForm(
  check: (read: (name: string) => string) => Errors,
  send: (read: (name: string) => string) => Promise<unknown>,
  explain: (code: number) => Errors,
) {
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const guard = useRef(createSubmitGuard());

  useEffect(() => {
    form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [errors]);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (guard.current.isPending()) return;
    const data = new FormData(event.currentTarget);
    const read = (name: string) => {
      const value = String(data.get(name) ?? "");
      return name === "password" ? value : value.trim();
    };
    const found = check(read);
    setErrors(found);
    if (Object.values(found).some(Boolean)) return;

    await guard.current.run(async () => {
      setBusy(true);
      try {
        await send(read);
      } catch (error) {
        const code = error instanceof Refused ? error.code : 0;
        setErrors(
          code === 429
            ? { form: busyMsg() }
            : { form: noServer(), ...(code && { form: bi("Ada yang salah di server. Coba lagi sebentar.", "Something went wrong on the server. Try again in a moment.") }), ...clean(explain(code)) },
        );
      } finally {
        setBusy(false);
      }
    });
  };

  return {
    errors,
    busy,
    props: {
      ref: form,
      onSubmit: submit,
      noValidate: true,
      "aria-busy": busy || undefined,
    },
  };
}
