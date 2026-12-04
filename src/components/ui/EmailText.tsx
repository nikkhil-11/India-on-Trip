/**
 * An email address that wraps at the "@" rather than mid-word.
 *
 * An address is one long unbreakable word, so a narrow column — the footer's
 * contact list especially — splits it at whatever character happens to reach
 * the edge ("…gmail.co" / "m"). The <wbr /> offers the browser one sensible
 * break point, so it wraps to "…official" / "@gmail.com" instead.
 */
export default function EmailText({ email }: { email: string }) {
  const at = email.indexOf("@");
  if (at < 0) return <>{email}</>;

  return (
    <>
      {email.slice(0, at)}
      <wbr />
      {email.slice(at)}
    </>
  );
}
