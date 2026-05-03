let authMode = "login";
let currentPage = 1;
const pageSize = 20;

const defaultUsers = [
  { username: "admin", email: "admin@example.com", password: "Admin@123", role: "ADMIN" },
  { username: "user", email: "user@example.com", password: "User@123", role: "USER" }
];

const defaultEmployees = [
  { id: 100101, name: "Aarav Sharma", email: "aarav@example.com", age: 25, mobile: "9876543210", department: "IT", designation: "Sr. Developer", salary: 75000 },
  { id: 100102, name: "Meera Rao", email: "meera@example.com", age: 29, mobile: "9876543211", department: "HR", designation: "HR Manager", salary: 58000 },
  { id: 100103, name: "Vikram Singh", email: "vikram@example.com", age: 35, mobile: "9876543212", department: "Finance", designation: "Lead Accountant", salary: 62000 },
  { id: 100104, name: "Ananya Iyer", email: "ananya@example.com", age: 24, mobile: "9876543213", department: "IT", designation: "Junior Developer", salary: 45000 },
  { id: 100105, name: "Rohan Gupta", email: "rohan@example.com", age: 31, mobile: "9876543214", department: "Sales", designation: "Sales Executive", salary: 35000 },
  { id: 100106, name: "Priya Verma", email: "priya@example.com", age: 27, mobile: "9876543215", department: "HR", designation: "Recruiter", salary: 42000 },
  { id: 100107, name: "Kabir Malhotra", email: "kabir@example.com", age: 33, mobile: "9876543216", department: "IT", designation: "Project Manager", salary: 95000 },
  { id: 100108, name: "Ishani Bose", email: "ishani@example.com", age: 26, mobile: "9876543217", department: "Finance", designation: "Analyst", salary: 48000 },
  { id: 100109, name: "Arjun Reddy", email: "arjun@example.com", age: 30, mobile: "9876543218", department: "Sales", designation: "Account Manager", salary: 55000 },
  { id: 100110, name: "Sanya Kapoor", email: "sanya@example.com", age: 28, mobile: "9876543219", department: "IT", designation: "UI/UX Designer", salary: 65000 },
  { id: 100111, name: "Aditya Jain", email: "aditya@example.com", age: 32, mobile: "9876543220", department: "HR", designation: "HR Director", salary: 110000 },
  { id: 100112, name: "Diya Mehra", email: "diya@example.com", age: 25, mobile: "9876543221", department: "Finance", designation: "Auditor", salary: 52000 },
  { id: 100113, name: "Karan Oberoi", email: "karan@example.com", age: 34, mobile: "9876543222", department: "IT", designation: "Backend Lead", salary: 88000 },
  { id: 100114, name: "Tara Singh", email: "tara@example.com", age: 29, mobile: "9876543223", department: "Sales", designation: "Regional Manager", salary: 78000 },
  { id: 100115, name: "Rishi Kumar", email: "rishi@example.com", age: 27, mobile: "9876543224", department: "HR", designation: "Generalist", salary: 38000 },
  { id: 100116, name: "Avni Shah", email: "avni@example.com", age: 30, mobile: "9876543225", department: "Finance", designation: "Tax Consultant", salary: 60000 },
  { id: 100117, name: "Manish Pandey", email: "manish@example.com", age: 28, mobile: "9876543226", department: "IT", designation: "QA Engineer", salary: 50000 },
  { id: 100118, name: "Sneha Pillai", email: "sneha@example.com", age: 26, mobile: "9876543227", department: "Sales", designation: "Support Specialist", salary: 32000 },
  { id: 100119, name: "Zoya Khan", email: "zoya@example.com", age: 31, mobile: "9876543228", department: "HR", designation: "Training Manager", salary: 56000 },
  { id: 100120, name: "Neil Dsouza", email: "neil@example.com", age: 33, mobile: "9876543229", department: "IT", designation: "Cloud Architect", salary: 120000 },
  { id: 100121, name: "Kiara Advani", email: "kiara@example.com", age: 27, mobile: "9876543230", department: "Finance", designation: "Financial Controller", salary: 85000 },
  { id: 100122, name: "Devansh Mittal", email: "devansh@example.com", age: 29, mobile: "9876543231", department: "Sales", designation: "Operations Lead", salary: 68000 },
  { id: 100123, name: "Myra Rajput", email: "myra@example.com", age: 25, mobile: "9876543232", department: "IT", designation: "Data Scientist", salary: 92000 },
  { id: 100124, name: "Ranveer Roy", email: "ranveer@example.com", age: 35, mobile: "9876543233", department: "HR", designation: "Chief HR Officer", salary: 150000 }
];

document.addEventListener("DOMContentLoaded", () => {
  if (!localStorage.getItem("users")) localStorage.setItem("users", JSON.stringify(defaultUsers));
  if (!localStorage.getItem("employees")) localStorage.setItem("employees", JSON.stringify(defaultEmployees));
  updateScreen();
  document.getElementById("authForm").addEventListener("submit", handleAuth);
  document.getElementById("employeeForm").addEventListener("submit", saveEmployee);
});

// --- Help Center Logic ---
function openHelp() { document.getElementById("helpModal").classList.remove("hidden"); }
function closeHelp() { document.getElementById("helpModal").classList.add("hidden"); }

// --- Auth Logic ---
function showAuth(mode) {
  authMode = mode;
  document.getElementById("authTitle").textContent = mode === "login" ? "Login" : "Sign Up";
  document.getElementById("authIdentifierLabel").textContent = mode === "login" ? "Username or Email" : "Username";
  document.getElementById("emailGroup").classList.toggle("hidden", mode === "login");
  document.getElementById("roleGroup").classList.toggle("hidden", mode === "login");
  document.getElementById("loginTab").classList.toggle("active", mode === "login");
  document.getElementById("signupTab").classList.toggle("active", mode === "signup");
  clearAuthErrors();
}

function handleAuth(event) {
  event.preventDefault();
  clearAuthErrors();
  const users = JSON.parse(localStorage.getItem("users"));
  const identifier = document.getElementById("authUsername").value.trim();
  const password = document.getElementById("authPassword").value;

  if (authMode === "signup") {
    const email = document.getElementById("authEmail").value.trim();
    const role = document.getElementById("authRole").value;
    if (!identifier) return showError("usernameError", "Required.");
    if (!email.includes("@")) return showError("emailError", "Invalid email.");
    if (password.length < 6) return showError("passwordError", "Min 6 chars.");
    users.push({ username: identifier, email, password, role });
    localStorage.setItem("users", JSON.stringify(users));
    alert("Signup success! Please login.");
    showAuth("login");
    return;
  }

  const user = users.find(u => (u.username === identifier || u.email === identifier) && u.password === password);
  if (!user) return showError("passwordError", "Invalid credentials.");
  localStorage.setItem("currentUser", JSON.stringify(user));
  updateScreen();
}

function updateScreen() {
  const user = JSON.parse(localStorage.getItem("currentUser"));
  document.getElementById("authSection").classList.toggle("hidden", !!user);
  document.getElementById("appSection").classList.toggle("hidden", !user);
  if (user) {
    document.getElementById("loggedUser").textContent = `${user.username} (${user.role})`;
    document.getElementById("userBox").classList.remove("hidden");
    document.getElementById("employeeFormSection").classList.toggle("hidden", user.role !== "ADMIN");
    renderEmployees();
  }
}

function logout() { localStorage.removeItem("currentUser"); location.reload(); }

function togglePasswordVisibility() {
  const input = document.getElementById("authPassword");
  const text = document.getElementById("toggleText");
  if (input.type === "password") {
    input.type = "text";
    text.textContent = "Hide";
  } else {
    input.type = "password";
    text.textContent = "Show";
  }
}

// --- Employee Management Logic ---
function renderEmployees() {
  const employees = JSON.parse(localStorage.getItem("employees"));
  const user = JSON.parse(localStorage.getItem("currentUser"));
  const search = document.getElementById("searchBox").value.toLowerCase();
  const filter = document.getElementById("filterDepartment").value;
  
  let filtered = employees.filter(e => 
    (e.name.toLowerCase().includes(search) || e.email.toLowerCase().includes(search) || e.id.toString().includes(search)) &&
    (filter === "" || e.department === filter)
  );

  const totalPages = Math.ceil(filtered.length / pageSize) || 1;
  if (currentPage > totalPages) currentPage = totalPages;
  document.getElementById("pageInfo").textContent = `Showing Page ${currentPage} of ${totalPages}`;
  
  const start = (currentPage - 1) * pageSize;
  const pageItems = filtered.slice(start, start + pageSize);
  const tbody = document.getElementById("employeeTable");
  tbody.innerHTML = "";
  
  pageItems.forEach(e => {
    tbody.innerHTML += `
      <tr>
        <td style="font-weight: 800; color: #94a3b8;">#${e.id}</td>
        <td>
          <div class="emp-name-cell">${e.name}</div>
          <div class="emp-sub-text">${e.designation}</div>
        </td>
        <td>${e.age}</td>
        <td>
          <div style="font-weight: 500;">${e.mobile}</div>
          <div class="emp-sub-text">${e.email}</div>
        </td>
        <td><span class="badge" style="background: #f1f5f9; padding: 4px 10px; border-radius: 6px; font-size: 0.8rem; font-weight: 700; color: #475569;">${e.department}</span></td>
        <td style="font-weight: 700;">₹${e.salary.toLocaleString()}</td>
        <td>
          <div class="actions-cell">
            <button class="btn-edit" onclick="editEmployee(${e.id})" ${user.role === 'ADMIN' ? '' : 'disabled'}>Edit</button>
            <button class="btn-delete" onclick="deleteEmployee(${e.id})" ${user.role === 'ADMIN' ? '' : 'disabled'}>Delete</button>
          </div>
        </td>
      </tr>
    `;
  });
}

function saveEmployee(e) {
  e.preventDefault();
  clearEmployeeErrors();
  const employees = JSON.parse(localStorage.getItem("employees"));
  const id = document.getElementById("employeeId").value;
  const emp = {
    id: id ? Number(id) : Math.floor(100000 + Math.random() * 900000),
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
    age: Number(document.getElementById("age").value),
    mobile: document.getElementById("mobile").value.trim(),
    department: document.getElementById("department").value,
    designation: document.getElementById("designation").value.trim(),
    salary: Number(document.getElementById("salary").value)
  };

  if (!emp.name) return showError("nameError", "Required.");
  const idx = employees.findIndex(i => i.id === emp.id);
  if (idx > -1) employees[idx] = emp; else employees.push(emp);
  localStorage.setItem("employees", JSON.stringify(employees));
  resetEmployeeForm();
  renderEmployees();
}

function editEmployee(id) {
  const e = JSON.parse(localStorage.getItem("employees")).find(i => i.id === id);
  if (!e) return;
  document.getElementById("employeeId").value = e.id;
  document.getElementById("name").value = e.name;
  document.getElementById("email").value = e.email;
  document.getElementById("age").value = e.age;
  document.getElementById("mobile").value = e.mobile;
  document.getElementById("department").value = e.department;
  document.getElementById("designation").value = e.designation;
  document.getElementById("salary").value = e.salary;
  document.getElementById("formTitle").textContent = "Edit Employee Details";
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function deleteEmployee(id) {
  if (!confirm("Are you sure?")) return;
  const emps = JSON.parse(localStorage.getItem("employees")).filter(e => e.id !== id);
  localStorage.setItem("employees", JSON.stringify(emps));
  renderEmployees();
}

// --- Export Functions ---
function exportExcel() {
  const employees = JSON.parse(localStorage.getItem("employees"));
  let csv = "ID,Name,Email,Age,Mobile,Department,Designation,Salary\n";
  employees.forEach(e => {
    csv += `${e.id},${e.name},${e.email},${e.age},${e.mobile},${e.department},${e.designation},${e.salary}\n`;
  });
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Employee_Data.csv';
  a.click();
}

function exportPDF() {
  const employees = JSON.parse(localStorage.getItem("employees"));
  const printWindow = window.open('', '_blank');
  let tableHtml = `<table style="width:100%; border-collapse: collapse; font-family: sans-serif;">
    <thead>
      <tr style="background: #1e293b; color: white;">
        <th style="padding: 10px; border: 1px solid #ddd;">ID</th>
        <th style="padding: 10px; border: 1px solid #ddd;">Name</th>
        <th style="padding: 10px; border: 1px solid #ddd;">Email</th>
        <th style="padding: 10px; border: 1px solid #ddd;">Dept</th>
        <th style="padding: 10px; border: 1px solid #ddd;">Designation</th>
        <th style="padding: 10px; border: 1px solid #ddd;">Salary</th>
      </tr>
    </thead>
    <tbody>`;
  
  employees.forEach(e => {
    tableHtml += `<tr>
      <td style="padding: 8px; border: 1px solid #ddd;">${e.id}</td>
      <td style="padding: 8px; border: 1px solid #ddd;">${e.name}</td>
      <td style="padding: 8px; border: 1px solid #ddd;">${e.email}</td>
      <td style="padding: 8px; border: 1px solid #ddd;">${e.department}</td>
      <td style="padding: 8px; border: 1px solid #ddd;">${e.designation}</td>
      <td style="padding: 8px; border: 1px solid #ddd;">₹${e.salary.toLocaleString()}</td>
    </tr>`;
  });
  
  tableHtml += `</tbody></table>`;
  
  printWindow.document.write(`
    <html>
      <head><title>Employee Report</title></head>
      <body style="padding: 20px;">
        <h1 style="text-align: center;">Employee Directory Report</h1>
        <p style="text-align: right;">Total Employees: ${employees.length}</p>
        ${tableHtml}
      </body>
    </html>
  `);
  printWindow.document.close();
  printWindow.focus();
  printWindow.print();
  printWindow.close();
}

function resetEmployeeForm() { document.getElementById("employeeForm").reset(); document.getElementById("employeeId").value = ""; document.getElementById("formTitle").textContent = "Add New Employee"; clearEmployeeErrors(); }
function previousPage() { if (currentPage > 1) { currentPage--; renderEmployees(); } }
function nextPage() { currentPage++; renderEmployees(); }
function clearAuthErrors() { ["usernameError", "emailError", "passwordError", "roleError"].forEach(id => document.getElementById(id).textContent = ""); }
function clearEmployeeErrors() { ["nameError", "empEmailError", "ageError", "mobileError", "departmentError", "designationError", "salaryError"].forEach(id => document.getElementById(id).textContent = ""); }
function showError(id, msg) { document.getElementById(id).textContent = msg; }
