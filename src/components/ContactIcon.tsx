import { Mail } from "lucide-react";

export function ContactIcon({ label }: { label: string }) {
  if (label === "Email") return <Mail aria-hidden size="1em" />;
  return (
    <svg aria-hidden="true" width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor">
      {label === "Instagram" ? (
        <>
          <g stroke="currentColor" strokeWidth="2" fill="none">
            <rect x="2" y="2" width="20" height="20" rx="6" />
            <circle cx="12" cy="12" r="4.6" />
          </g>
          <circle cx="18" cy="6" r="1.25" />
        </>
      ) : (
        <path d="M12 .3a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.23c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18a4.64 4.64 0 0 1 1.24 3.22c0 4.61-2.81 5.62-5.48 5.92.43.38.81 1.1.81 2.23v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .3Z" />
      )}
    </svg>
  );
}
