import classNames from "classnames/bind";
import styles from "./Header.module.scss";
import imgs from "../../assets/image";
import Icons from "../Icons";
import LayoutSeeDetail from "../LayoutSeeDetail";
import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import icons from "../../assets/icon";

const cls = classNames.bind(styles);

const positionEnds = [
  {
    region: "Miền Bắc",
    items: [
      "Hà Nội",
      "Sapa",
      "Hà Giang",
      "Hạ Long",
      "Ninh Bình",
      "Mộc Châu",
      "Cao Bằng",
      "Cát Bà",
    ],
  },
  {
    region: "Miền Trung",
    items: [
      "Huế",
      "Đà Nẵng",
      "Hội An",
      "Phong Nha",
      "Quy Nhơn",
      "Nha Trang",
      "Đà Lạt",
    ],
  },
  {
    region: "Miền Nam",
    items: [
      "TP. Hồ Chí Minh",
      "Vũng Tàu",
      "Côn Đảo",
      "Tây Ninh",
      "Cần Thơ",
      "Châu Đốc",
      "Cà Mau",
      "Phú Quốc",
      "Nam Du",
      "Mỹ Tho",
    ],
  },
];

function HeaderLayout() {
  const listNav = [
    { title: "Miền Bắc", type: "region" },
    { title: "Miền Nam", type: "region" },
    { title: "Miền Trung", type: "region" },
    { title: "MICE", type: "link", path: "/mice" },
    { title: "Giới thiệu", type: "link", path: "/introduce" },
    { title: "Liên hệ", type: "link", path: "/contact" },
  ];

  const [openDetail, setOpenDetail] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState("");

  const [openLogin, setOpenLogin] = useState(false);
  const [openRegister, setOpenRegister] = useState(false);

  const [currentUser, setCurrentUser] = useState(() => {
    const savedUser = localStorage.getItem("currentUser");

    if (!savedUser) return null;

    try {
      return JSON.parse(savedUser);
    } catch {
      return null;
    }
  });

  const [loginForm, setLoginForm] = useState({
    phoneOrEmail: "",
    password: "",
  });

  const [loginErrors, setLoginErrors] = useState({});

  const [registerForm, setRegisterForm] = useState({
    fullName: "",
    phoneOrEmail: "",
    password: "",
    confirmPassword: "",
  });

  const [registerErrors, setRegisterErrors] = useState({});

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^(0|\+84)\d{9}$/;

  function isValidPhoneOrEmail(value) {
    return emailRegex.test(value) || phoneRegex.test(value);
  }

  function handleSeeDetail(region) {
    const selected = positionEnds.find((item) => item.region === region);

    if (!selected) return null;

    return (
      <ul className={cls("list--positionEnd")}>
        {selected.items.map((item, index) => (
          <li
            className={cls("list--positionEnd-item")}
            key={index}
            onClick={() => setOpenDetail(false)}
          >
            {item}
          </li>
        ))}
      </ul>
    );
  }

  // ================= LOGIN =================

  function handleChangeLogin(e) {
    const { name, value } = e.target;

    setLoginForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setLoginErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  }

  function validateLogin() {
    const errors = {};

    const phoneOrEmail = loginForm.phoneOrEmail.trim();
    const password = loginForm.password.trim();

    if (!phoneOrEmail) {
      errors.phoneOrEmail = "Vui lòng nhập email hoặc số điện thoại";
    } else if (!isValidPhoneOrEmail(phoneOrEmail)) {
      errors.phoneOrEmail = "Email hoặc số điện thoại không hợp lệ";
    }

    if (!password) {
      errors.password = "Vui lòng nhập mật khẩu";
    } else if (password.length < 6) {
      errors.password = "Mật khẩu phải có ít nhất 6 ký tự";
    }

    setLoginErrors(errors);

    return Object.keys(errors).length === 0;
  }

  function handleSubmitLogin(e) {
    e.preventDefault();

    if (!validateLogin()) return;

    const fakeUser = {
      fullName: "Khách hàng",
      phoneOrEmail: loginForm.phoneOrEmail,
      avatar: "",
    };

    setCurrentUser(fakeUser);
    localStorage.setItem("currentUser", JSON.stringify(fakeUser));

    setOpenLogin(false);

    setLoginForm({
      phoneOrEmail: "",
      password: "",
    });

    setLoginErrors({});
  }

  // ================= REGISTER =================

  function handleChangeRegister(e) {
    const { name, value } = e.target;

    setRegisterForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setRegisterErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  }

  function validateRegister() {
    const errors = {};

    const fullName = registerForm.fullName.trim();
    const phoneOrEmail = registerForm.phoneOrEmail.trim();
    const password = registerForm.password.trim();
    const confirmPassword = registerForm.confirmPassword.trim();

    if (!fullName) {
      errors.fullName = "Vui lòng nhập họ và tên";
    } else if (fullName.length < 2) {
      errors.fullName = "Họ và tên phải có ít nhất 2 ký tự";
    }

    if (!phoneOrEmail) {
      errors.phoneOrEmail = "Vui lòng nhập email hoặc số điện thoại";
    } else if (!isValidPhoneOrEmail(phoneOrEmail)) {
      errors.phoneOrEmail = "Email hoặc số điện thoại không hợp lệ";
    }

    if (!password) {
      errors.password = "Vui lòng nhập mật khẩu";
    } else if (password.length < 6) {
      errors.password = "Mật khẩu phải có ít nhất 6 ký tự";
    }

    if (!confirmPassword) {
      errors.confirmPassword = "Vui lòng nhập lại mật khẩu";
    } else if (confirmPassword !== password) {
      errors.confirmPassword = "Mật khẩu nhập lại không khớp";
    }

    setRegisterErrors(errors);

    return Object.keys(errors).length === 0;
  }

  function handleSubmitRegister(e) {
    e.preventDefault();

    if (!validateRegister()) return;

    const newUser = {
      fullName: registerForm.fullName,
      phoneOrEmail: registerForm.phoneOrEmail,
      avatar: "",
    };

    setCurrentUser(newUser);
    localStorage.setItem("currentUser", JSON.stringify(newUser));

    setOpenRegister(false);

    setRegisterForm({
      fullName: "",
      phoneOrEmail: "",
      password: "",
      confirmPassword: "",
    });

    setRegisterErrors({});
  }

  function handleLogout() {
    setCurrentUser(null);
    localStorage.removeItem("currentUser");
  }

  return (
    <div className={cls("header")}>
      <div className={cls("header--logo")}>
        <Link to="/">
          <img className={cls("header--logo-img")} src={imgs.logo} alt="logo" />
        </Link>

        <img
          className={cls("header--logo-history")}
          src={imgs.history}
          alt="logo"
        />
      </div>

      <div className={cls("header--right")}>
        <div className={cls("header--right-top")}>
          <div className={cls("header--wrapper-phone")}>
            <div className={cls("wrapper--phone")}>
              <div className={cls("header--phone-icon")}>
                <Icons name="phone" className={cls("phone--icon")} />
              </div>

              <div className={cls("header--phone-address")}>
                <span> +84 829 746 325</span>
                <p>TP.HCM</p>
              </div>
            </div>

            <div className={cls("wrapper--phone")}>
              <div className={cls("header--phone-icon")}>
                <Icons name="phone" className={cls("phone--icon")} />
              </div>

              <div className={cls("header--phone-address")}>
                <span> +84 829 746 325</span>
                <p>Hà Nội</p>
              </div>
            </div>
          </div>

          <div className={cls("header--wrapper-button")}>
            {!currentUser ? (
              <button
                className={`global--button ${cls("header--button-login")}`}
                type="button"
                onClick={() => setOpenLogin(true)}
              >
                Đăng nhập
              </button>
            ) : (
              <div className={cls("header--user-menu")}>
                <button className={cls("header--avatar-btn")} type="button">
                  <Icons
                    className={cls("header--avatar-img")}
                    name="user"
                    // src={currentUser.avatar || icons.user}
                    // alt="user"
                  />
                </button>
                <span>User</span>

                <div className={cls("header--user-dropdown")}>
                  <Link to="/user" className={cls("header--dropdown-item")}>
                    Thông tin
                  </Link>

                  <button
                    type="button"
                    className={cls("header--dropdown-item")}
                    onClick={handleLogout}
                  >
                    Đăng xuất
                  </button>
                </div>
              </div>
            )}

            <NavLink to="/booked">
              <button
                className={`global--button ${cls("header--button-register")}`}
                type="button"
              >
                Tour đã đặt
              </button>
            </NavLink>
          </div>
        </div>

        <div className={cls("header--right-bot")}>
          <ul className={cls("header--list-category")}>
            {listNav.map((item) => (
              <li className={cls("category--item")} key={item.title}>
                {item.type === "region" ? (
                  <span
                    onClick={() => {
                      setSelectedRegion(item.title);
                      setOpenDetail(true);
                    }}
                  >
                    {item.title}
                  </span>
                ) : (
                  <NavLink to={item.path} className={cls("category--link")}>
                    {item.title}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <LayoutSeeDetail
        title={selectedRegion}
        open={openDetail}
        onClose={() => setOpenDetail(false)}
      >
        {handleSeeDetail(selectedRegion)}
      </LayoutSeeDetail>

      <LayoutSeeDetail
        title="Đăng nhập"
        open={openLogin}
        onClose={() => setOpenLogin(false)}
      >
        <form
          className={cls("login--form")}
          onSubmit={handleSubmitLogin}
          noValidate
        >
          <div className={cls("login--group")}>
            <label className={cls("login--label")}>
              Email hoặc số điện thoại
            </label>

            <input
              className={cls("login--input", {
                "login--input-error": loginErrors.phoneOrEmail,
              })}
              type="text"
              name="phoneOrEmail"
              placeholder="Nhập email hoặc số điện thoại"
              value={loginForm.phoneOrEmail}
              onChange={handleChangeLogin}
            />

            {loginErrors.phoneOrEmail && (
              <p className={cls("login--error")}>{loginErrors.phoneOrEmail}</p>
            )}
          </div>

          <div className={cls("login--group")}>
            <label className={cls("login--label")}>Mật khẩu</label>

            <input
              className={cls("login--input", {
                "login--input-error": loginErrors.password,
              })}
              type="password"
              name="password"
              placeholder="Nhập mật khẩu"
              value={loginForm.password}
              onChange={handleChangeLogin}
            />

            {loginErrors.password && (
              <p className={cls("login--error")}>{loginErrors.password}</p>
            )}
          </div>

          <div className={cls("login--options")}>
            <label className={cls("login--remember")}>
              <input type="checkbox" />
              <span>Ghi nhớ đăng nhập</span>
            </label>

            <button type="button" className={cls("login--forgot")}>
              Quên mật khẩu?
            </button>
          </div>

          <button type="submit" className={cls("login--submit")}>
            Đăng nhập
          </button>

          <p className={cls("login--register-text")}>
            Chưa có tài khoản?
            <button
              type="button"
              className={cls("login--register-btn")}
              onClick={() => {
                setOpenLogin(false);
                setOpenRegister(true);
              }}
            >
              Đăng kí ngay
            </button>
          </p>
        </form>
      </LayoutSeeDetail>

      <LayoutSeeDetail
        title="Đăng kí"
        open={openRegister}
        onClose={() => setOpenRegister(false)}
      >
        <form
          className={cls("login--form")}
          onSubmit={handleSubmitRegister}
          noValidate
        >
          <div className={cls("login--group")}>
            <label className={cls("login--label")}>Họ và tên</label>

            <input
              className={cls("login--input", {
                "login--input-error": registerErrors.fullName,
              })}
              type="text"
              name="fullName"
              placeholder="Nhập họ và tên"
              value={registerForm.fullName}
              onChange={handleChangeRegister}
            />

            {registerErrors.fullName && (
              <p className={cls("login--error")}>{registerErrors.fullName}</p>
            )}
          </div>

          <div className={cls("login--group")}>
            <label className={cls("login--label")}>
              Email hoặc số điện thoại
            </label>

            <input
              className={cls("login--input", {
                "login--input-error": registerErrors.phoneOrEmail,
              })}
              type="text"
              name="phoneOrEmail"
              placeholder="Nhập email hoặc số điện thoại"
              value={registerForm.phoneOrEmail}
              onChange={handleChangeRegister}
            />

            {registerErrors.phoneOrEmail && (
              <p className={cls("login--error")}>
                {registerErrors.phoneOrEmail}
              </p>
            )}
          </div>

          <div className={cls("login--group")}>
            <label className={cls("login--label")}>Mật khẩu</label>

            <input
              className={cls("login--input", {
                "login--input-error": registerErrors.password,
              })}
              type="password"
              name="password"
              placeholder="Nhập mật khẩu"
              value={registerForm.password}
              onChange={handleChangeRegister}
            />

            {registerErrors.password && (
              <p className={cls("login--error")}>{registerErrors.password}</p>
            )}
          </div>

          <div className={cls("login--group")}>
            <label className={cls("login--label")}>Nhập lại mật khẩu</label>

            <input
              className={cls("login--input", {
                "login--input-error": registerErrors.confirmPassword,
              })}
              type="password"
              name="confirmPassword"
              placeholder="Nhập lại mật khẩu"
              value={registerForm.confirmPassword}
              onChange={handleChangeRegister}
            />

            {registerErrors.confirmPassword && (
              <p className={cls("login--error")}>
                {registerErrors.confirmPassword}
              </p>
            )}
          </div>

          <button type="submit" className={cls("login--submit")}>
            Đăng kí
          </button>

          <p className={cls("login--register-text")}>
            Đã có tài khoản?
            <button
              type="button"
              className={cls("login--register-btn")}
              onClick={() => {
                setOpenRegister(false);
                setOpenLogin(true);
              }}
            >
              Đăng nhập
            </button>
          </p>
        </form>
      </LayoutSeeDetail>
    </div>
  );
}

export default HeaderLayout;
