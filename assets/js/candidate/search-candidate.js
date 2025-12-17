// ================= CONSTANTS =================
const SEARCH_INPUT_ID = "quickSearchInput";

/**
 * Filter candidate list by name, email or phone
 * @param {Array} data
 * @param {string} keyword
 */
export function filterCandidates(data, keyword = "") {
  const lowerKeyword = keyword.trim().toLowerCase();

  if (!lowerKeyword) return data;

  return data.filter(c =>
    (c.CandidateName || "").toLowerCase().includes(lowerKeyword) ||
    (c.Email || "").toLowerCase().includes(lowerKeyword) ||
    (c.Mobile || "").toLowerCase().includes(lowerKeyword)
  ); 
}



document
  .getElementById(SEARCH_INPUT_ID)
  .addEventListener("input", e => {
    filterCandidates(e.target.value);
  });