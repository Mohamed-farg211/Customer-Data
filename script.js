// =======================
// ربط الـ Inputs
// =======================
const nameInput = document.getElementById("name");
const phoneInput = document.getElementById("phone");
const addressInput = document.getElementById("address");
const sizeInput = document.getElementById("size");
const codeInput = document.getElementById("code");
const priceInput = document.getElementById("price");
const notesInput = document.getElementById("notes");
const logoSelect = document.getElementById("logoType");



const printArea = document.getElementById("print-area");
const listDiv = document.getElementById("customerList");

// =======================
// بيانات العملاء
// =======================
const customers = [];

// =======================
// تحميل البيانات من localStorage
// =======================
const savedCustomers = localStorage.getItem("customers");
if (savedCustomers) {
  customers.push(...JSON.parse(savedCustomers));
  renderList();
}

// =======================
// حفظ البيانات
// =======================
function saveCustomers() {
  localStorage.setItem("customers", JSON.stringify(customers));
}

// =======================
// إضافة عميل
// =======================
function addCustomer() {
  if (!nameInput.value || !phoneInput.value) {
    alert("من فضلك أدخل اسم العميل ورقم الهاتف");
    return;
  }

  const customer = {
    name: nameInput.value,
    phone: phoneInput.value,
    address: addressInput.value,
    size: sizeInput.value,
    code: codeInput.value,
    price: priceInput.value,
    notes: notesInput.value
  };

  customers.push(customer);
  saveCustomers();
  clearInputs();
  renderList();
}

// =======================
// عرض قائمة العملاء
// =======================
function renderList() {
  listDiv.innerHTML = "";

  customers.forEach((c, index) => {
    const div = document.createElement("div");
    div.className = "customer-row";
    div.innerHTML = `
      <strong>${index + 1}</strong> - ${c.name} | ${c.phone}
      <button onclick="editCustomer(${index})">✏️ تعديل</button>
      <button onclick="deleteCustomer(${index})">🗑 حذف</button>
    `;
    listDiv.appendChild(div);
  });
}

// =======================
// حذف عميل
// =======================
function deleteCustomer(index) {
  if (!confirm("متأكد من حذف العميل؟")) return;
  customers.splice(index, 1);
  saveCustomers();
  renderList();
}

// =======================
// تعديل عميل
// =======================
function editCustomer(index) {
  const c = customers[index];

  nameInput.value = c.name;
  phoneInput.value = c.phone;
  addressInput.value = c.address;
  sizeInput.value = c.size;
  codeInput.value = c.code;
  priceInput.value = c.price;
  notesInput.value = c.notes || "";


  customers.splice(index, 1);
  saveCustomers();
  renderList();
}

// =======================
// إنشاء الفاتورة
// =======================
function createInvoiceHTML(customer) {
  let logoText = "Digital Brand";
  let logoNumber = "01500352449"; // الرقم الافتراضي

  const selectedLogo = logoSelect.value;
  if (selectedLogo === "antika") {
    logoText = "Antika";
    logoNumber = "01234567890"; // الرقم الخاص باللوجو Antika
  } else if (selectedLogo === "gallery-decore") {
    logoText = "Gallery Decor";
    logoNumber = "09876543211"; // الرقم الخاص باللوجو Gallery Decor
  }
  return `
    <div class="invoice">
      <div class="invoice-header">Gallery Antika</div>

      <div class="invoice-body">
        <div class="left">
          <div class="box">
            <span>الكود</span>
            <div class="value ltr">${customer.code}</div>
          </div>
          <div class="box">
            <span>السعر</span>
            <div class="value ltr">${customer.price}</div>
          </div>
        </div>

        <div class="right">
          <div><span>اسم العميل</span> / <span class="value-text">${customer.name}</span></div>
          <div><span>رقم الهاتف</span> / <span class="value-text ltr">${customer.phone}</span></div>
          <div><span>العنوان</span> / <span class="value-text">${customer.address}</span></div>
          <div><span>المقاس</span> / <span class="value-text">${customer.size}</span></div>
          <div><span>ملاحظات</span> / <span class="value-text">${customer.notes || "-"}</span></div>
        </div>
      </div>

      <div class="watermark">
        ${logoText}<br>${logoNumber}
      </div>
    </div>
  `;
}

// =======================
// طباعة الفواتير (6 في الصفحة)
// =======================
function renderInvoices() {
  if (customers.length === 0) {
    alert("لا توجد فواتير للطباعة");
    return;
  }

  printArea.innerHTML = "";

  customers.forEach((customer, index) => {
    if (index % 6 === 0) {
      const page = document.createElement("div");
      page.className = "print-page";
      printArea.appendChild(page);
    }

    const pages = document.querySelectorAll(".print-page");
    pages[pages.length - 1].innerHTML += createInvoiceHTML(customer);
  });

  window.print();
}

// =======================
// تحميل PDF
// =======================
function downloadInvoices() {
  if (customers.length === 0) {
    alert("لا توجد فواتير للتحميل");
    return;
  }

  printArea.innerHTML = "";

  customers.forEach((customer, index) => {
    if (index % 6 === 0) {
      const page = document.createElement("div");
      page.className = "print-page";
      page.style.pageBreakAfter = "always";
      printArea.appendChild(page);
    }

    const pages = document.querySelectorAll(".print-page");
    pages[pages.length - 1].innerHTML += createInvoiceHTML(customer);
  });

  html2pdf()
    .set({
      margin: 5,
      filename: "فواتير-Gallery-Antika.pdf",
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait" }
    })
    .from(printArea)
    .save();
}

// =======================
// مسح كل البيانات
// =======================
function resetAll() {
  if (!confirm("هل أنت متأكد من مسح كل البيانات؟")) return;

  customers.length = 0;
  localStorage.removeItem("customers");
  listDiv.innerHTML = "";
  printArea.innerHTML = "";
  clearInputs();
}

// =======================
// تفريغ الحقول
// =======================
function clearInputs() {
  nameInput.value = "";
  phoneInput.value = "";
  addressInput.value = "";
  sizeInput.value = "";
  codeInput.value = "";
  priceInput.value = "";
}
