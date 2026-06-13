export function ContactForm() {
  return (
    <form className="public-card space-y-4 p-6">
      <input className="w-full rounded-xl border border-gray-strong p-3" placeholder="Name" />
      <input className="w-full rounded-xl border border-gray-strong p-3" placeholder="Email" />
      <textarea className="w-full rounded-xl border border-gray-strong p-3" placeholder="Message" />
    </form>
  );
}
