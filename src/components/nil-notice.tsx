export function NilNotice({ isMinor }: { isMinor?: boolean }) {
  return (
    <aside className="rounded-xl border border-alert/30 bg-alert-soft p-4 text-sm text-ink" role="note">
      <p className="font-medium text-alert">NIL compliance notice</p>
      <p className="mt-1 text-ink-muted">
        NIL rules vary by state, school, and association. This is not legal advice — check with your
        school&apos;s athletic department and disclose deals as required.
      </p>
      <ul className="mt-2 list-inside list-disc text-ink-muted">
        <li>Review school / association NIL policy</li>
        <li>Confirm prohibited categories</li>
        {isMinor ? (
          <li>Under 18: a parent or guardian must review and sign any deal.</li>
        ) : null}
      </ul>
    </aside>
  );
}
