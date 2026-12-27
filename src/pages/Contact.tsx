import { useState, type FormEvent } from "react";
import { PageHero } from "../components/ui";

const fields = ["name", "email", "subject", "message"] as const;
const empty = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Partial<typeof empty>>({});
  const [done, setDone] = useState(false);

  function submit(e: FormEvent) {
    e.preventDefault();
    const next: Partial<typeof empty> = {};
    fields.forEach((f) => { if (!values[f].trim()) next[f] = `Enter your ${f}.`; });
    if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = "Enter an email like name@example.com.";
    setErrors(next);
    const ok = Object.keys(next).length === 0;
    setDone(ok);
    if (ok) setValues(empty);
  }

  return (<><PageHero title="Get in touch" text="Questions, ideas or partnerships. Email us at hello@safarive.com." />
    <form noValidate onSubmit={submit} className="wrap section max-w-2xl space-y-5">
      {fields.map((f) => {
        const props = { id: f, value: values[f], "aria-invalid": !!errors[f], "aria-describedby": errors[f] ? `${f}-error` : undefined, onChange: (e: { target: { value: string } }) => { setValues({ ...values, [f]: e.target.value }); setDone(false); }, className: "mt-1 w-full rounded-lg border border-ink/25 p-3" };
        return <div key={f}><label htmlFor={f} className="font-semibold capitalize">{f}</label>{f === "message" ? <textarea rows={6} {...props} /> : <input type={f === "email" ? "email" : "text"} {...props} />}{errors[f] && <p id={`${f}-error`} className="text-sm text-red-700">{errors[f]}</p>}</div>;
      })}
      <button className="rounded-full bg-pine px-6 py-3 font-semibold text-white hover:bg-sea">Send message</button>
      {done && <p role="status" className="rounded-lg bg-mist p-4">Demo only: your form passed the checks, but <strong>no message was sent</strong>. Please email hello@safarive.com.</p>}
    </form></>);
}
