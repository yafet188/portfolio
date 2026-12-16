/* Four-point star used in the hero and tickers */
export default function Star({ className }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">
      <path d="M50 0 Q65.4 34.6 100 50 Q65.4 65.4 50 100 Q34.6 65.4 0 50 Q34.6 34.6 50 0Z" />
    </svg>
  )
}
