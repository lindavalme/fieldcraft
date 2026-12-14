/* The decorative status strip shown when the prototype sits in a frame or iframe. Hidden from assistive tech. */
export function FrameBar() {
  return (
    <div className="fbar" aria-hidden="true"><span>9:41</span><span className="fbar-i"><svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5" width="3" height="7" rx="1"/><rect x="10" y="2.5" width="3" height="9.5" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg><svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M1.5 4.2a9.5 9.5 0 0 1 13 0M4 7a6 6 0 0 1 8 0"/><circle cx="8" cy="10" r="1.1" fill="currentColor" stroke="none"/></svg><svg width="27" height="13" viewBox="0 0 27 13" fill="none"><rect x=".6" y=".6" width="23" height="11.8" rx="3.6" stroke="currentColor" strokeWidth="1.2" opacity=".6"/><rect x="2.2" y="2.2" width="17" height="8.6" rx="2.2" fill="currentColor"/><path d="M25.2 4.5v4c.9-.3 1.5-1.1 1.5-2s-.6-1.7-1.5-2Z" fill="currentColor" opacity=".6"/></svg></span></div>
  );
}
