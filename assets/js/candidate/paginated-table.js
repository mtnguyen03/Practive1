// ================= IMPORTS =================
import candidateData from "./candidate-data.js";
import { renderTable, getCandidatesFromStorage } from "./candidate-table.js";
import {filterCandidates } from "./search-candidate.js";
// ================= CONSTANTS =================
const SEARCH_INPUT_ID = "quickSearchInput";

// ================= STATE =================
let currentPage = 1; // Current page index (1-based)
let rowsPerPage = 25; // Number of records per page
let currentData = candidateData.Data.PageData; // Data after search/filter

// ================= PAGINATION FUNCTIONS =================


/**
 * Render table data based on current page and rows per page
 * @dateCreate 2025-12-17
 * @param {Array} data - optional data (search / filter result)
 */
export function renderPaginatedTable(data) {
  // Nếu có data mới → cập nhật currentData
  if (Array.isArray(data)) {
    currentData = data;
    currentPage = 1; // reset về trang 1 khi filter/search
  }

  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;

  const pageData = currentData.slice(startIndex, endIndex);

  renderTable(pageData);

  updatePaginationInfo();
}



/**
 * Update pagination information (total records, page range, buttons state)
 * @dateCreate 2025-12-17
 */
function updatePaginationInfo() {
  const total = currentData.length;

  // Update total records text
  document.getElementById("totalRecords").textContent = total;

  // Calculate visible record range
  const start = total === 0 ? 0 : (currentPage - 1) * rowsPerPage + 1;
  const end = Math.min(currentPage * rowsPerPage, total);

  // Update page range text
  document.getElementById("pageRange").textContent = `${start} - ${end}`;

  // Enable / disable navigation buttons
  document.getElementById("prevBtn").disabled = currentPage === 1;
  document.getElementById("nextBtn").disabled = end >= total;
}

/**
 * Handle change of rows per page
 * @dateCreate 2025-12-17
 */
function changeRowsPerPage() {
  rowsPerPage = Number(document.getElementById("rowsPerPage").value);

  // Reset to first page when rows per page changes
  currentPage = 1;
  renderPaginatedTable();
}

/**
 * Navigate to previous page
 * @dateCreate 2025-12-17
 */
function previousPage() {
  if (currentPage > 1) {
    currentPage--;
    renderPaginatedTable();
  }
}

/**
 * Navigate to next page
 * @dateCreate 2025-12-17
 */
function nextPage() {
  const maxPage = Math.ceil(currentData.length / rowsPerPage);

  if (currentPage < maxPage) {
    currentPage++;
    renderPaginatedTable();
  }
}

// ================= EVENT BINDINGS =================

// Previous page button
document.getElementById("prevBtn").addEventListener("click", previousPage);

// Next page button
document.getElementById("nextBtn").addEventListener("click", nextPage);

// Rows per page selector
document
  .getElementById("rowsPerPage")
  .addEventListener("change", changeRowsPerPage);

// Quick search input
document.getElementById(SEARCH_INPUT_ID).addEventListener("input", (e) => {
  const keyword = e.target.value;

  // Filter data based on search keyword
  const allData = getCandidatesFromStorage();
  currentData = filterCandidates(allData, keyword);
  // Reset to first page after search
  currentPage = 1;
  renderPaginatedTable();
});

// ================= INIT =================

// Initial render
renderPaginatedTable();
