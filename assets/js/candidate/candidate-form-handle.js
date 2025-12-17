import { renderTable, getCandidatesFromStorage } from "./candidate-table.js";
import { renderPaginatedTable } from "./paginated-table.js";
const STORAGE_KEY = "CANDIDATE_LIST";
let currentData = getCandidatesFromStorage(); // Dữ liệu ban đầu khi load trang

console.log("[INIT] Dữ liệu ban đầu từ storage:", currentData);

/**
 * Handle submit candidate form - WITH FULL DEBUG
 */
function handleSubmit(event) {
  console.log(
    "%c=== BẮT ĐẦU SUBMIT FORM ===",
    "color: blue; font-weight: bold"
  );

  event.preventDefault();

  const form = document.getElementById("candidateForm");
  if (!form) {
    console.error("Không tìm thấy form #candidateForm");
    return;
  }

  const candidate = collectFormData(form);
  console.log("Dữ liệu thu thập từ form:", candidate);

  if (!beforeSave(candidate)) {
    console.warn("Validate thất bại → dừng lưu");
    return;
  }

  doSave(candidate);

  endSave(form);
}

/**
 * Collect data - WITH DEBUG
 */
function collectFormData(form) {
  const now = new Date().toISOString(); // 2025-12-17T16:15:55.780Z

  return {
    // Trường bắt buộc để render đúng
    CandidateName:
      form.querySelector(".fullname-row input")?.value.trim() || "",
    Mobile: form.phone?.value.trim() || "",
    Email:
      form.querySelector('input[placeholder*="email"]')?.value.trim() || "",
    AreaName: form.querySelector(".area-row input")?.value.trim() || "",
    ChannelName: form.source?.value || "",

    // Ngày tháng đúng định dạng ISO như API
    ApplyDate: form.querySelector(".form-row-apply-date input")?.value
      ? new Date(
          form.querySelector(".form-row-apply-date input").value +
            "T00:00:00.000+07:00"
        ).toISOString()
      : null,
    Birthday: form.birthday?.value
      ? new Date(form.birthday.value + "T00:00:00.000+07:00").toISOString()
      : null,

    // Giới tính theo kiểu số như API (1 = Nam, 0 = Nữ)
    Gender:
      form.gender?.value === "Male"
        ? 1
        : form.gender?.value === "FeMale"
        ? 0
        : null,

    Address:
      form.querySelector('input[placeholder*="địa chỉ"]')?.value.trim() || "",

    // Các trường khác để tránh lỗi render
    CandidateID: null, // hoặc Date.now() nếu muốn
    RecruitmentChannelID: null,
    RecruitmentID: null,
    JobPositionName: "",
    RecruitmentName: "",
    RecruitmentRoundName: "",
    RecruitmentCampaignNames: null,
    Overall: null,
    EducationDegreeName: "",
    EducationPlaceName: "",
    EducationMajorName: "",
    WorkPlaceRecent: "",
    AttractivePersonnel: "",
    OrganizationUnitName: null,
    PresenterName: null,
    ProbationInfoStatus: null,
    IsTalentPoolDetail: 0,
    AccountPortal: null,
    TagInfos: null,
    CandidateStatusID: null,
    ReasonRemoved: null,
    CollaboratorName: "",
    HireDate: null,
    OfferStatus: null,
    Avatar: null,
    AvatarColor: getRandomColor(),
    Active: 1,
    IsNew: 1,
    IsDuplicate: 0,
    IsHaveCV: 0,
    FileCVID: null,

    // Các trường phụ
    CountTask: null,
    Score: 0,
    IsSelfUpdate: 0,
    IsNewProbationInfo: 0,
    IsSentProbationInfo: 0,
    UnreadEmailQuantity: 0,
    UnreadCommentQuantity: 0,

    id: Date.now(),
    createdAt: now,
  };
}

// Hàm tạo màu ngẫu nhiên như trước
function getRandomColor() {
  const colors = [
    "#FF6B6B",
    "#4ECDC4",
    "#45B7D1",
    "#96CEB4",
    "#FECA57",
    "#DDA0DD",
    "#AA64E3",
    "#39C5AB",
    "#64D271",
    "#EDC201",
    "#FC91AD",
    "#21AAEA",
  ];
  return colors[Math.floor(Math.random() * colors.length)];
}

/**
 * Validate - WITH DEBUG
 */
function beforeSave(candidate) {
  if (!candidate.CandidateName || candidate.CandidateName.trim() === "") {
    alert("Họ và tên không được để trống");
    console.warn("Validate lỗi: Họ tên trống");
    return false;
  }
  if (!candidate.Mobile || candidate.Mobile.trim() === "") {
    alert("Số điện thoại không được để trống");
    console.warn("Validate lỗi: SĐT trống");
    return false;
  }
  console.log("%cValidate thành công", "color: green");
  return true;
}

/**
 * Save to localStorage & CẬP NHẬT currentData - FIX CHÍNH
 */
function doSave(candidate) {
  console.log("Đang lưu ứng viên vào localStorage...");

  let data = [];
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    data = stored ? JSON.parse(stored) : [];
    if (!Array.isArray(data)) data = [];
  } catch (e) {
    console.error("Lỗi parse localStorage:", e);
    data = [];
  }

  data.push(candidate);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));

  // === FIX QUAN TRỌNG: Cập nhật lại currentData ===
  currentData = data;

  console.log(
    "%cLưu thành công! Tổng ứng viên:",
    "color: green; font-weight: bold",
    currentData.length
  );
  console.log("Ứng viên vừa thêm:", candidate);
}

/**
 * Reset UI sau khi lưu - WITH DEBUG + FIX
 */
function endSave(form) {
  // 1. Reset form
  form.reset();
  // 2. Đóng modal
  if (typeof closeModal === "function") {
    closeModal();
  } else {
    console.warn("Hàm closeModal() không tồn tại");
  }

  // 3. Render lại bảng với dữ liệu MỚI NHẤT
  renderPaginatedTable(currentData);
  location.reload;
}

// Chờ DOM load xong rồi gắn sự kiện submit
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("candidateForm");

  if (!form) {
    console.error("Không tìm thấy form #candidateForm");
    return;
  }

  form.addEventListener("submit", handleSubmit);
});
