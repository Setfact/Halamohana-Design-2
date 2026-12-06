export function GalleryViewfinderIcon() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 9V5.5A1.5 1.5 0 0 1 5.5 4H9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
      <path d="M15 4h3.5A1.5 1.5 0 0 1 20 5.5V9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
      <path d="M20 15v3.5a1.5 1.5 0 0 1-1.5 1.5H15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
      <path d="M9 20H5.5A1.5 1.5 0 0 1 4 18.5V15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
      <rect x="8.5" y="8.5" width="7" height="7" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export function ChevronDownIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 12" fill="none" aria-hidden="true" className={className}>
      <path
        d="M2 4.5L6 8.5L10 4.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function SelectArrowIcon() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3.5 6l4.5 4.5L12.5 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function EmailIcon() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect x="2.5" y="4.2" width="15" height="11.6" rx="1.5" stroke="currentColor" strokeWidth="1.35" />
      <path d="M2.9 5.2 10 10.6l7.1-5.4" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" />
    </svg>
  )
}

export function PhoneIcon() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M6.6 2.5H4.2c-.9 0-1.7.8-1.6 1.7.6 7 6.2 12.6 13.2 13.2.9.1 1.7-.7 1.7-1.6v-2.4l-3.3-1.2-1.6 1.6a10.3 10.3 0 0 1-4.5-4.5l1.6-1.6L6.6 2.5Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function SliderArrowLeftIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M15 4L7 12L15 20" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function SliderArrowRightIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M9 4L17 12L9 20" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
