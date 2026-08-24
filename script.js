const students = [
  {
    id: "SV240184",
    name: "Nguyễn Minh Anh",
    initials: "MA",
    dob: "14 / 03 / 2005",
    cohort: "2023 - 2027",
    faculty: "Công nghệ thông tin",
    group: "Công nghệ",
    className: "CNTT-K35A",
    program: "Kỹ sư",
    advisor: "TS. Lê Quốc Hùng",
    email: "minhanh.nguyen@sv.tlu.edu.vn",
    status: "Đang học",
    color: "linear-gradient(145deg, #dd8465, #6e3152)",
  },
  {
    id: "SV240219",
    name: "Trần Gia Bảo",
    initials: "GB",
    dob: "02 / 11 / 2004",
    cohort: "2023 - 2027",
    faculty: "Khoa học dữ liệu",
    group: "Công nghệ",
    className: "KHDL-K35B",
    program: "Cử nhân",
    advisor: "ThS. Phạm Mai Lan",
    email: "giabao.tran@sv.tlu.edu.vn",
    status: "Đang học",
    color: "linear-gradient(145deg, #3f8c99, #1e4f70)",
  },
  {
    id: "SV230067",
    name: "Lê Hoàng Ngọc",
    initials: "HN",
    dob: "25 / 06 / 2004",
    cohort: "2022 - 2026",
    faculty: "Quản trị kinh doanh",
    group: "Kinh tế",
    className: "QTKD-K34C",
    program: "Cử nhân",
    advisor: "TS. Vũ Thanh Bình",
    email: "hoangngoc.le@sv.tlu.edu.vn",
    status: "Đang học",
    color: "linear-gradient(145deg, #8b6db6, #433263)",
  },
  {
    id: "SV250031",
    name: "Phạm Khánh Linh",
    initials: "KL",
    dob: "09 / 09 / 2006",
    cohort: "2024 - 2028",
    faculty: "Thiết kế truyền thông",
    group: "Thiết kế",
    className: "TKTT-K36A",
    program: "Cử nhân",
    advisor: "ThS. Nguyễn Thu Hà",
    email: "khanhlinh.pham@sv.tlu.edu.vn",
    status: "Đang học",
    color: "linear-gradient(145deg, #cf6b7f, #742b46)",
  },
  {
    id: "SV220142",
    name: "Đỗ Đức Thành",
    initials: "ĐT",
    dob: "18 / 01 / 2003",
    cohort: "2021 - 2025",
    faculty: "Tài chính - Ngân hàng",
    group: "Kinh tế",
    className: "TCNH-K33B",
    program: "Cử nhân",
    advisor: "TS. Trương Ngọc Minh",
    email: "ducthanh.do@sv.tlu.edu.vn",
    status: "Thực tập",
    color: "linear-gradient(145deg, #b58b46, #6a4920)",
  },
  {
    id: "SV250096",
    name: "Võ Thảo Vy",
    initials: "TV",
    dob: "30 / 07 / 2006",
    cohort: "2024 - 2028",
    faculty: "Thiết kế đồ họa",
    group: "Thiết kế",
    className: "TKĐH-K36B",
    program: "Cử nhân",
    advisor: "ThS. Hoàng Anh Tú",
    email: "thaovy.vo@sv.tlu.edu.vn",
    status: "Đang học",
    color: "linear-gradient(145deg, #427e78, #214b50)",
  },
];

const elements = {
  list: document.querySelector("#student-list"),
  empty: document.querySelector("#empty-state"),
  search: document.querySelector("#search-input"),
  resultCount: document.querySelector("#result-count"),
  position: document.querySelector("#record-position"),
  prev: document.querySelector("#prev-button"),
  next: document.querySelector("#next-button"),
  card: document.querySelector("#id-card"),
  avatar: document.querySelector("#card-avatar"),
  status: document.querySelector("#card-status"),
  name: document.querySelector("#card-name"),
  id: document.querySelector("#card-id"),
  dob: document.querySelector("#card-dob"),
  cohort: document.querySelector("#card-cohort"),
  faculty: document.querySelector("#card-faculty"),
  email: document.querySelector("#detail-email"),
  className: document.querySelector("#detail-class"),
  program: document.querySelector("#detail-program"),
  advisor: document.querySelector("#detail-advisor"),
  filters: [...document.querySelectorAll(".filter-chip")],
};

let activeFilter = "Tất cả";
let selectedId = students[0].id;
let visibleStudents = [...students];

function normalizeText(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase();
}

function getVisibleIndex() {
  return visibleStudents.findIndex((student) => student.id === selectedId);
}

function createStudentRow(student) {
  const button = document.createElement("button");
  const isSelected = student.id === selectedId;

  button.type = "button";
  button.className = `student-row${isSelected ? " selected" : ""}`;
  button.dataset.id = student.id;
  button.setAttribute("role", "option");
  button.setAttribute("aria-selected", String(isSelected));
  button.innerHTML = `
    <span class="list-avatar" style="--avatar-bg: ${student.color}">${student.initials}</span>
    <span class="student-row-text">
      <strong>${student.name}</strong>
      <span>${student.id} · ${student.className}</span>
    </span>
    <svg class="row-arrow" viewBox="0 0 24 24" aria-hidden="true">
      <path d="m9 18 6-6-6-6" />
    </svg>
  `;
  button.addEventListener("click", () => selectStudent(student.id));
  return button;
}

function renderList() {
  elements.list.replaceChildren(...visibleStudents.map(createStudentRow));
  elements.empty.hidden = visibleStudents.length > 0;
  elements.list.hidden = visibleStudents.length === 0;
  elements.resultCount.textContent = `${visibleStudents.length} hồ sơ`;
  updateNavigation();
}

function renderStudent(student) {
  elements.card.classList.add("switching");

  window.setTimeout(() => {
    elements.avatar.textContent = student.initials;
    elements.avatar.style.setProperty("--avatar-bg", student.color);
    elements.avatar.setAttribute("aria-label", `Ảnh đại diện của ${student.name}`);
    elements.status.textContent = student.status;
    elements.name.textContent = student.name;
    elements.id.textContent = student.id;
    elements.dob.textContent = student.dob;
    elements.cohort.textContent = student.cohort;
    elements.faculty.textContent = student.faculty;
    elements.email.textContent = student.email;
    elements.email.href = `mailto:${student.email}`;
    elements.className.textContent = student.className;
    elements.program.textContent = student.program;
    elements.advisor.textContent = student.advisor;
    elements.card.classList.remove("switching");
  }, 110);
}

function updateNavigation() {
  const index = getVisibleIndex();
  const hasResults = visibleStudents.length > 0 && index >= 0;
  elements.position.textContent = hasResults
    ? `${String(index + 1).padStart(2, "0")} / ${String(visibleStudents.length).padStart(2, "0")}`
    : "00 / 00";
  elements.prev.disabled = !hasResults || index === 0;
  elements.next.disabled = !hasResults || index === visibleStudents.length - 1;
}

function selectStudent(id) {
  const student = students.find((entry) => entry.id === id);
  if (!student) return;

  selectedId = id;
  renderList();
  renderStudent(student);
}

function applyFilters() {
  const query = normalizeText(elements.search.value.trim());
  visibleStudents = students.filter((student) => {
    const matchesFaculty = activeFilter === "Tất cả" || student.group === activeFilter;
    const searchable = normalizeText(`${student.name} ${student.id} ${student.faculty} ${student.className}`);
    return matchesFaculty && searchable.includes(query);
  });

  if (visibleStudents.length && !visibleStudents.some((student) => student.id === selectedId)) {
    selectedId = visibleStudents[0].id;
    renderStudent(visibleStudents[0]);
  }

  renderList();
}

elements.search.addEventListener("input", applyFilters);

elements.filters.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    elements.filters.forEach((filter) => {
      const isActive = filter === button;
      filter.classList.toggle("active", isActive);
      filter.setAttribute("aria-pressed", String(isActive));
    });
    applyFilters();
  });
});

elements.prev.addEventListener("click", () => {
  const index = getVisibleIndex();
  if (index > 0) selectStudent(visibleStudents[index - 1].id);
});

elements.next.addEventListener("click", () => {
  const index = getVisibleIndex();
  if (index >= 0 && index < visibleStudents.length - 1) {
    selectStudent(visibleStudents[index + 1].id);
  }
});

document.addEventListener("keydown", (event) => {
  const isSearchShortcut = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";
  if (isSearchShortcut) {
    event.preventDefault();
    elements.search.focus();
    return;
  }

  if (event.target.matches("input")) return;
  if (event.key === "ArrowLeft") elements.prev.click();
  if (event.key === "ArrowRight") elements.next.click();
});

renderList();
renderStudent(students[0]);
