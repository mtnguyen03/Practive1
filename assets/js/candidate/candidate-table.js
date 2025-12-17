// ================= IMPORT =================
import candidateData from "./candidate-data.js";
import { filterCandidates } from "./search-candidate.js";
// ================= CONSTANTS =================
const EMPTY_CELL_HTML = '<span class="empty-cell">--</span>';
const TABLE_BODY_ID = "tableBody";
const SELECT_ALL_ID = "selectAll";

const CLASS_TAG = "tag";
const CLASS_AVATAR = "avatar";
const CLASS_STATUS_ACTIVE = "status-badge status-active";
const CLASS_GENDER_MALE = "gender-male";
const CLASS_GENDER_FEMALE = "gender-female";

const SEARCH_INPUT_ID = "quickSearchInput";

const STORAGE_KEY = "CANDIDATE_LIST";

let currentData = getCandidatesFromStorage();

// ================= UTILITY FUNCTIONS =================

/**
 * Render tag list from JSON string
 * @param {string} tagInfos - JSON string of tags
 * @returns {string} HTML string
 * @dateCreate 2025-12-17
 */
function renderTags(tagInfos) {
  if (!tagInfos) return EMPTY_CELL_HTML;

  try {
    const tags = JSON.parse(tagInfos);
    return tags
      .map(
        (tag) =>
          `<span class="${CLASS_TAG}" style="background:${tag.TagColor};color:${tag.TextColor}">
            ${tag.TagName}
          </span>`
      )
      .join(" ");
  } catch {
    return EMPTY_CELL_HTML;
  }
}

/**
 * Render gender label
 * @param {number} gender - 1: Male, 0: Female
 * @returns {string} HTML string
 * @dateCreate 2025-12-17
 */
function renderGender(gender) {
  if (gender === 1) return `<span class="${CLASS_GENDER_MALE}">Nam</span>`;
  if (gender === 0) return `<span class="${CLASS_GENDER_FEMALE}">Nữ</span>`;
  return EMPTY_CELL_HTML;
}

/**
 * Render offer status
 * @param {number} status - Offer status code
 * @returns {string} HTML string
 * @dateCreate 2025-12-17
 */
function renderOfferStatus(status) {
  const STATUS_TEXT = {
    1: "Đã gửi",
    2: "Đã chấp nhận",
  };

  return status
    ? `<span class="${CLASS_STATUS_ACTIVE}">${STATUS_TEXT[status]}</span>`
    : EMPTY_CELL_HTML;
}

// ================= RENDER TABLE =================

/**
 * Render candidate table
 * @dateCreate 2025-12-17
 */
export function renderTable(data) {
  const tbody = document.getElementById(TABLE_BODY_ID);

  tbody.innerHTML = data
    .map(
      (candidate, index) => `
      <tr>
        <td class="checkbox-col">
          <input type="checkbox" data-id="${index}">
        </td>
        <td>
          <div class="user-cell display-flex align-items-center">
            <span class="${CLASS_AVATAR}" style="background:${
        candidate.AvatarColor
      }">
              ${getInitials(candidate.CandidateName)}
            </span>
            ${candidate.CandidateName || EMPTY_CELL_HTML}
          </div>
        </td>
        <td>${candidate.Email || EMPTY_CELL_HTML}</td>
        <td>${candidate.Mobile || EMPTY_CELL_HTML}</td>
        <td>${candidate.RecruitmentCampaignNames || EMPTY_CELL_HTML}</td>
        <td>${candidate.JobPositionName || EMPTY_CELL_HTML}</td>
        <td>${candidate.RecruitmentName || EMPTY_CELL_HTML}</td>
        <td>${candidate.RecruitmentRoundName || EMPTY_CELL_HTML}</td>
        <td>${candidate.Overall || EMPTY_CELL_HTML}</td>
        <td>${formatDate(candidate.ApplyDate)}</td>
        <td>${candidate.ChannelName || EMPTY_CELL_HTML}</td>
        <td>${candidate.EducationDegreeName || EMPTY_CELL_HTML}</td>
        <td>${candidate.EducationPlaceName || EMPTY_CELL_HTML}</td>
        <td>${candidate.EducationMajorName || EMPTY_CELL_HTML}</td>
        <td>${candidate.WorkPlaceRecent || EMPTY_CELL_HTML}</td>
        <td>${candidate.AttractivePersonnel || EMPTY_CELL_HTML}</td>
        <td>${candidate.OrganizationUnitName || EMPTY_CELL_HTML}</td>
        <td>${candidate.IsTalentPoolDetail || EMPTY_CELL_HTML}</td>
        <td>${candidate.AreaName || EMPTY_CELL_HTML}</td>
        <td>${candidate.PresenterName || EMPTY_CELL_HTML}</td>
        <td>${candidate.ProbationInfoStatus || EMPTY_CELL_HTML}</td>
        <td>${candidate.IsTalentPoolDetail || EMPTY_CELL_HTML}</td>
        <td>${candidate.AccountPortal || EMPTY_CELL_HTML}</td>
        <td>${renderTags(candidate.TagInfos)}</td>
        <td>
          ${
            candidate.Active
              ? `<span class="${CLASS_STATUS_ACTIVE}">Hoạt động</span>`
              : EMPTY_CELL_HTML
          }
        </td>
        <td>${renderGender(candidate.Gender)}</td>
        <td>${formatDate(candidate.Birthday)}</td>
        <td>${candidate.Address || EMPTY_CELL_HTML}</td>
        <td>${candidate.ReasonRemoved || EMPTY_CELL_HTML}</td>
        <td>${candidate.CollaboratorName || EMPTY_CELL_HTML}</td>
        <td>${formatDate(candidate.HireDate)}</td>
        <td>${renderOfferStatus(candidate.OfferStatus)}</td>
      </tr>
    `
    )
    .join("");
}

export function getCandidatesFromStorage() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

function initCandidateData(defaultData) {
  const stored = localStorage.getItem(STORAGE_KEY);

  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultData));
    console.log("[init] Saved default data to localStorage");
  }
}


// ================= EVENTS =================

/**
 * Select / deselect all checkboxes
 * @dateCreate 2025-12-17
 */
document.getElementById(SELECT_ALL_ID).addEventListener("change", (e) => {
  const checkboxes = document.querySelectorAll('tbody input[type="checkbox"]');
  checkboxes.forEach((cb) => (cb.checked = e.target.checked));
});

/**
 * search candidate
 *
 * @dateCreate 2025-12-17
 */

document.getElementById(SEARCH_INPUT_ID).addEventListener("input", (e) => {
  const keyword = e.target.value;
  const allData = getCandidatesFromStorage();
  currentData = filterCandidates(allData, keyword);
  renderTable(currentData);
});

// ================= INIT =================
initCandidateData(candidateData.Data.PageData);
renderTable(currentData);
