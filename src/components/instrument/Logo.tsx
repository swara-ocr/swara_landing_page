// The SWAARA logo: the name written in English braille (Grade 1) beside the wordmark.
// Filled dots are raised dots, outlined dots are empty. s = 2,3,4; w = 2,4,5,6; a = 1; a = 1; r = 1,2,3,5; a = 1.
const DOTS = `<circle cx="4.2" cy="4.2" r="3.6" fill="none" stroke="#161616" stroke-width="1.2" opacity="0.35"/><circle cx="4.2" cy="15.2" r="4.2" fill="#161616"/><circle cx="4.2" cy="26.2" r="4.2" fill="#161616"/><circle cx="15.2" cy="4.2" r="4.2" fill="#161616"/><circle cx="15.2" cy="15.2" r="3.6" fill="none" stroke="#161616" stroke-width="1.2" opacity="0.35"/><circle cx="15.2" cy="26.2" r="3.6" fill="none" stroke="#161616" stroke-width="1.2" opacity="0.35"/><circle cx="30.2" cy="4.2" r="3.6" fill="none" stroke="#161616" stroke-width="1.2" opacity="0.35"/><circle cx="30.2" cy="15.2" r="4.2" fill="#161616"/><circle cx="30.2" cy="26.2" r="3.6" fill="none" stroke="#161616" stroke-width="1.2" opacity="0.35"/><circle cx="41.2" cy="4.2" r="4.2" fill="#161616"/><circle cx="41.2" cy="15.2" r="4.2" fill="#161616"/><circle cx="41.2" cy="26.2" r="4.2" fill="#161616"/><circle cx="56.2" cy="4.2" r="4.2" fill="#161616"/><circle cx="56.2" cy="15.2" r="3.6" fill="none" stroke="#161616" stroke-width="1.2" opacity="0.35"/><circle cx="56.2" cy="26.2" r="3.6" fill="none" stroke="#161616" stroke-width="1.2" opacity="0.35"/><circle cx="67.2" cy="4.2" r="3.6" fill="none" stroke="#161616" stroke-width="1.2" opacity="0.35"/><circle cx="67.2" cy="15.2" r="3.6" fill="none" stroke="#161616" stroke-width="1.2" opacity="0.35"/><circle cx="67.2" cy="26.2" r="3.6" fill="none" stroke="#161616" stroke-width="1.2" opacity="0.35"/><circle cx="82.2" cy="4.2" r="4.2" fill="#161616"/><circle cx="82.2" cy="15.2" r="3.6" fill="none" stroke="#161616" stroke-width="1.2" opacity="0.35"/><circle cx="82.2" cy="26.2" r="3.6" fill="none" stroke="#161616" stroke-width="1.2" opacity="0.35"/><circle cx="93.2" cy="4.2" r="3.6" fill="none" stroke="#161616" stroke-width="1.2" opacity="0.35"/><circle cx="93.2" cy="15.2" r="3.6" fill="none" stroke="#161616" stroke-width="1.2" opacity="0.35"/><circle cx="93.2" cy="26.2" r="3.6" fill="none" stroke="#161616" stroke-width="1.2" opacity="0.35"/><circle cx="108.2" cy="4.2" r="4.2" fill="#161616"/><circle cx="108.2" cy="15.2" r="4.2" fill="#161616"/><circle cx="108.2" cy="26.2" r="4.2" fill="#161616"/><circle cx="119.2" cy="4.2" r="3.6" fill="none" stroke="#161616" stroke-width="1.2" opacity="0.35"/><circle cx="119.2" cy="15.2" r="4.2" fill="#161616"/><circle cx="119.2" cy="26.2" r="3.6" fill="none" stroke="#161616" stroke-width="1.2" opacity="0.35"/><circle cx="134.2" cy="4.2" r="4.2" fill="#161616"/><circle cx="134.2" cy="15.2" r="3.6" fill="none" stroke="#161616" stroke-width="1.2" opacity="0.35"/><circle cx="134.2" cy="26.2" r="3.6" fill="none" stroke="#161616" stroke-width="1.2" opacity="0.35"/><circle cx="145.2" cy="4.2" r="3.6" fill="none" stroke="#161616" stroke-width="1.2" opacity="0.35"/><circle cx="145.2" cy="15.2" r="3.6" fill="none" stroke="#161616" stroke-width="1.2" opacity="0.35"/><circle cx="145.2" cy="26.2" r="3.6" fill="none" stroke="#161616" stroke-width="1.2" opacity="0.35"/>`;

export default function Logo() {
  return (
    <>
      <svg
        width={156}
        height={30.4}
        viewBox="0 0 156 30.4"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        focusable="false"
        dangerouslySetInnerHTML={{ __html: DOTS }}
      />
      <span>swaara</span>
    </>
  );
}
