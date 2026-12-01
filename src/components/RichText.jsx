// Renders "[[bold]]" spans from content/site.js as <b>.
export default function RichText({ text }) {
  return text.split(/\[\[(.+?)\]\]/g).map((part, i) => (i % 2 ? <b key={i}>{part}</b> : part))
}
