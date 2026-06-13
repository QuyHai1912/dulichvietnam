import { useState } from "react";
import classNames from "classnames/bind";
import style from "./User.module.scss";
import imgs from "../../assets/image";

const cls = classNames.bind(style);

const initialUser = {
  img: imgs.avatar,
  email: "quynguyen.19122004@gmail.com",
  name: "Nguyễn Văn Quý",
  phone: "0829746325",
  sex: 1,
  birthday: "19/12/2004",
  cccd: "040204022316",
};

function User() {
  const [user, setUser] = useState(initialUser);
  const [formData, setFormData] = useState(initialUser);
  const [isEdit, setIsEdit] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "sex" ? Number(value) : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!isEdit) {
      setFormData(user);
      setIsEdit(true);
      return;
    }

    setUser(formData);
    setIsEdit(false);
  };

  return (
    <div className={cls("user")}>
      <div className={cls("user--container")}>
        <h2>Thông tin cá nhân</h2>

        <div className={cls("user--content")}>
          <div className={cls("user--content-avatar")}>
            <h4>Ảnh đại diện</h4>

            <div className={cls("user--avatar-img")}>
              <img src={user.img} alt="avatar" />
            </div>
          </div>

          <div className={cls("user--content-infor")}>
            <h4>Thông tin cơ bản</h4>

            <form className={cls("user--infor-form")} onSubmit={handleSubmit}>
              <div className={cls("user--infor-top")}>
                <div className={cls("user--infor-wrapper")}>
                  <label>Họ tên</label>
                  <input
                    name="name"
                    value={formData.name}
                    disabled={!isEdit}
                    onChange={handleChange}
                  />
                </div>

                <div className={cls("user--infor-wrapper")}>
                  <label>Email</label>
                  <input
                    name="email"
                    value={formData.email}
                    disabled={!isEdit}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className={cls("user--infor-bottom")}>
                <div className={cls("user--infor-wrapper")}>
                  <label>Giới tính</label>

                  <select
                    name="sex"
                    value={formData.sex}
                    disabled={!isEdit}
                    onChange={handleChange}
                  >
                    <option value={1}>Nam</option>
                    <option value={0}>Nữ</option>
                  </select>
                </div>

                <div className={cls("user--infor-wrapper")}>
                  <label>Ngày sinh</label>
                  <input
                    name="birthday"
                    value={formData.birthday}
                    disabled={!isEdit}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className={cls("user--infor-bottom")}>
                <div className={cls("user--infor-wrapper")}>
                  <label>Số điện thoại</label>

                  <input
                    name="phone"
                    value={formData.phone}
                    disabled={!isEdit}
                    onChange={handleChange}
                  />
                </div>

                <div className={cls("user--infor-wrapper")}>
                  <label>Số CCCD</label>

                  <input
                    name="cccd"
                    value={formData.cccd}
                    disabled={!isEdit}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className={cls("user--infor-btn")}>
                <button type="submit">{isEdit ? "Update" : "Edit"}</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default User;
