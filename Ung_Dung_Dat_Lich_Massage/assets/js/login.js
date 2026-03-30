const form = document.getElementById("formLogin");
const emailInput = document.getElementById("emailLogin");
const passInput = document.getElementById("passLogin");

const setError = (element, message) => {
  const inputControl = element.closest(".inputLogin");
  const errorMessage = inputControl.querySelector(".error-message-login");
  errorMessage.textContent = message;
  element.style.borderColor = "red";
  errorMessage.style.color = "red";
};

const setSuccess = (element, message) => {
  const inputControl = element.closest(".inputLogin");
  const errorMessage = inputControl.querySelector(".error-message-login");
  errorMessage.textContent = "";
  element.style.borderColor = "white";
};

const validEmail = (email) => {
  const re =
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  return re.test(String(email).toLocaleLowerCase());
};

const validate = () => {
  const email = emailInput.value.trim();
  const pass = passInput.value.trim();
  let isValid = true;
  if (!email) {
    setError(emailInput, "Email không được để trống");
    isValid = false;
  } else if (!validEmail(email)) {
    setError(emailInput, "Email nhập sai định dạng");
    isValid = false;
  } else {
    setSuccess(emailInput);
  }

  if (!pass) {
    setError(passInput, "Mật khẩu không được để trống");
    isValid = false;
  } else if (pass.length < 8) {
    setError(passInput, "Mật khẩu tối thiểu 8 kí tự");
    isValid = false;
  } else {
    setSuccess(passInput);
  }
  return isValid;
};

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (validate()) {
    Swal.fire({
      position: "top-end",
      icon: "success",
      title: "Đăng nhập thành công",
      showConfirmButton: false,
      timer: 1500,
    }).then(() => {
      window.location.href = "/Ung_Dung_Dat_Lich_Massage/indext.html";
    });
  }
});
const setUpToggle = (toggleId, passWordId) => {
  const toggleIcon = document.getElementById(toggleId);
  const passWordInput = document.getElementById(passWordId);
  toggleIcon.addEventListener("click", () => {
    const checkPass = passWordInput.type === "password";
    passWordInput.type = checkPass ? "text" : "password";
  });
};
setUpToggle("togglePasswordLogin", "passLogin");
