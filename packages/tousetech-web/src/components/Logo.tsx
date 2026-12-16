// Two mirrored halves around x=32, so the mark is always centered in its box.
export default function Logo() {
  return (
    <svg viewBox="0 0 64 48" width="40" height="30" aria-hidden="true">
      <path d="M0 0H31V48L21 41V11H11Z" fill="#fff" />
      <path d="M64 0H33V48L43 41V11H53Z" fill="#007bff" />
    </svg>
  );
}
