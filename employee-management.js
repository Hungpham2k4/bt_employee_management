// Khai bao mang du lieu
const employees = [];
let index = 0;
// Khai bao bien tro den cac phan tu
const inputFullname = document.getElementById("fullname");
const inputDob = document.getElementById("dob");
const inputEmail = document.getElementById("email");
const inputAddress = document.getElementById("address");
const formManagement = document.getElementById("form-management");
const employeeTable = document.getElementById("employeeTable");
const total = document.getElementById("total");

const showListEmployees = () => {
  employeeTable.innerHTML = "";
  employees.forEach((employee) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
                <td>${employee.id}</td>
                <td>${employee.fullname}</td>
                <td>${employee.dob}</td>
                <td>${employee.email}</td>
                <td>${employee.address}</td>
                <td>
                  <button data-id="${employee.id}" class="btn btn-primary btnEdit">✏ Sửa</button>
                  <button data-id="${employee.id}" class="btn btn-danger btnDelete">🗑 Xóa</button>
                </td>
            `;
    employeeTable.appendChild(tr);
    formManagement.reset();
  });

  //   Hiển thị tổng số nhân viên
  total.innerText = employees.length;
};

// Thêm
formManagement.addEventListener("submit", (e) => {
  e.preventDefault();
  const fullname = inputFullname.value.trim();
  const dob = inputDob.value.trim();
  const address = inputAddress.value.trim();
  const email = inputEmail.value.trim();

  if (!fullname || !dob || !address || !email) {
    alert("Bạn cần nhập đầy đủ thông tin");
  } else {
    const emailRegex = /^[^s@]+@[^s@]+.[^s@]+$/;
    if (emailRegex.test(email)) {
      console.log(emailRegex.test(email));
      const newEmployee = {
        id: index++,
        fullname,
        dob,
        email,
        address,
      };

      employees.push(newEmployee);
      console.log(employees);
    } else {
      alert("Email phải đúng định dạng: ...@...com");
    }
  }
  showListEmployees();
});

// Xoa | Sua
employeeTable.addEventListener("click", (e) => {
  const id = Number(e.target.dataset.id);

  //   Xoa
  if (e.target.classList.contains("btnDelete")) {
    if (confirm("Ban co chac chan muon xoa")) {
      employees.splice(
        employees.findIndex((index) => index.id === id),
        1
      );
      showListEmployees();
    }
  }

  //   Sua
  if (e.target.classList.contains("btnEdit")) {
    const employee = employees.find((index) => index.id === id);
    const newName = prompt("Nhap ten moi");

    // Kiểm tra nếu không nhập nội dung mới thì không cập nhật
    if (newName) {
      // Gán giá trị mới
      employee.fullname = newName;
      // tuong tu cho address, phone, dob
    }

    showListEmployees();
  }
});

showListEmployees();
