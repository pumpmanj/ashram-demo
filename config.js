/* =========================================================
   ASHRAM SITE SETTINGS — the only file you need to edit
   for launch-day changes.
   ========================================================= */
window.ASHRAM = {
  // PRE-LICENSE SITE. Keep this false here. When the AHCA license is
  // granted, publish the full site (branch wording-design-cleanup)
  // instead of flipping this switch: this version has no service pages.
  licensed: false,

  // Flip to true the day Joint Commission accreditation is granted.
  // Separate from licensure: the "Pending Joint Commission
  // Accreditation" notices stay up until this is true.
  accredited: false,

  // Fill in when ready — call buttons appear automatically.
  phone: "",          // e.g. "(850) 555-0123"
  fax: "",            // e.g. "(850) 555-0124"
  email: "info@ashramhomecare.com",

  // Where form submissions are sent. Create a free form at
  // formspree.io and paste its endpoint here, e.g.
  // "https://formspree.io/f/abcdwxyz". Until then, nothing is sent and
  // forms ask visitors to email us instead.
  formEndpoint: "",

  // Résumé upload on the Careers application. Needs a Formspree plan
  // that includes file uploads (Personal or higher). On the free plan,
  // set this to false and applicants are asked to email their résumé.
  resumeUploads: false
};
(function (c, d) {
  var h = d.documentElement;
  h.classList.toggle("licensed", !!c.licensed);
  h.classList.toggle("accredited", !!c.accredited);
  h.classList.toggle("has-phone", !!c.phone);
  h.classList.toggle("has-fax", !!c.fax);
})(window.ASHRAM, document);
