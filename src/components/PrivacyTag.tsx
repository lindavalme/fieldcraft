import { Icon } from './Icon';

/* The line under the Kitt composer. */
export function TrustLine() {
  return (
    <p className="trust">
      <span className="tr-l"><span className="tr-i"><Icon name="lock" /></span><b>Private to you.</b> <button className="tr-link" type="button">What does this mean?</button></span>
      <span className="tr-l">Kitt is AI, not a therapist. In crisis, call or text 988.</span>
    </p>
  );
}
