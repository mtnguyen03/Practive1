// ================= CONSTANTS =================
const MODAL_OVERLAY_ID = "modalOverlay";
const CANDIDATE_FORM_ID = "candidateForm";
const SLIDEBAR_ID = "slidebar";
const TOGGLE_ICON_ID = "toggleIcon";

const EMPTY_CELL_HTML = '<span class="empty-cell">--</span>';

const CLASS_ACTIVE = "active";
const CLASS_SHOW = "show";
const CLASS_COLLAPSED = "collapsed";
const CLASS_HIDEN = "hidden";

const TIME_LOCAL_VN = "vi-VN";
// ================= FUNCTIONS =================

/**
 * Toggle dropdown (open / close)
 * @param {Event} e - Click event
 * @dateCreate 2025-12-17
 */
function toggleDropdown(e) {
  e.stopPropagation();
  const dropdown = e.currentTarget;
  dropdown.classList.toggle(CLASS_SHOW);
}


/**
 * Open the modal popup
 * @dateCreate 2025-12-17
 */
function openModal() {
  document.getElementById(MODAL_OVERLAY_ID).classList.add(CLASS_ACTIVE);
  document.body.style.overflow = CLASS_HIDEN;
}

/**
 * Close the modal popup and reset the form
 * @dateCreate 2025-12-17
 */
function closeModal() {
  document.getElementById(MODAL_OVERLAY_ID).classList.remove(CLASS_ACTIVE);
  document.body.style.overflow = "";
  document.getElementById(CANDIDATE_FORM_ID).reset();
}

/**
 * Close modal when clicking on overlay background
 * @param {MouseEvent} event - Mouse click event
 * @dateCreate 2025-12-17
 */
function closeModalOnOverlay(event) {
  if (event.target === event.currentTarget) {
    closeModal();
  }
}

/**
 * Format date string to locale (default: Vietnamese)
 * @param {string} dateStr
 * @param {string} locale - (default: vi-VN)
 * @returns {string}
 * @dateCreate 2025-12-17
 */
function formatDate(dateStr, locale = TIME_LOCAL_VN) {
  if (!dateStr) return EMPTY_CELL_HTML;
  const date = new Date(dateStr);
  return date.toLocaleDateString(locale);
}

/**
 * Get initials from full name
 * @param {string} name - Full name
 * @returns {string} Initials
 * @dateCreate 2025-12-17
 */
function getInitials(name) {
  if (!name) return "?";
  const parts = name.trim().split(" ");
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return parts[0][0].toUpperCase() + parts[parts.length - 1][0].toUpperCase();
}




