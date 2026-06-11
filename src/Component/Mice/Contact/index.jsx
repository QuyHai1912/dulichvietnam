import { useState } from "react";
import classNames from "classnames/bind";
import style from "./Contact.module.scss";
import imgs from "../../../assets/image";

const cls = classNames.bind(style);

function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    company: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Vui lòng nhập họ tên.";
    if (!form.phone.trim()) newErrors.phone = "Vui lòng nhập số điện thoại.";
    if (!form.email.trim()) newErrors.email = "Vui lòng nhập email.";
    else if (!/\S+@\S+\.\S+/.test(form.email))
      newErrors.email = "Email không hợp lệ.";
    if (!form.company.trim()) newErrors.company = "Vui lòng nhập công ty.";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return; // không submit
    }
    setErrors({});
    // Xử lý submit form tại đây
    console.log("Form submitted:", form);
  };

  return (
    <div className={cls("contact--wrapper")}>
      <div className={cls("contact--container")}>
        <div className={cls("contact--container-text")}>
          <h2 className={cls("contact--heading")}>
            LÊN KẾ HOẠCH CHO CHUYẾN ĐI CỦA BẠN
          </h2>
          <p className={cls("contact--text")}>
            Thêm 1 bước nữa thôi, kỳ nghỉ trong mơ của bạn sẽ thành hiện thực.
            Hãy điền vào biểu mẫu này các thông tin cần thiết để chúng tôi có
            thể hiểu hơn những mong đợi của bạn.
          </p>
        </div>
        <div className={cls("contact--content")}>
          {/* Left image */}
          <div className={cls("contact--image")}>
            <img src={imgs.contactMice} alt="Ms. Lan" />
            <span className={cls("contact--phone")}>0829 746 325 (Ms.Lan)</span>
          </div>

          {/* Right form */}
          <div className={cls("contact--form")}>
            <h3 className={cls("contact--subheading")}>THÔNG TIN LIÊN HỆ</h3>
            <form
              className={cls("contact--form-fields")}
              onSubmit={handleSubmit}
            >
              <input
                type="text"
                name="name"
                placeholder="Tên người liên hệ *"
                value={form.name}
                onChange={handleChange}
              />
              {errors.name && (
                <span className={cls("contact--form-error")}>
                  {errors.name}
                </span>
              )}

              <input
                type="text"
                name="phone"
                placeholder="Số điện thoại *"
                value={form.phone}
                onChange={handleChange}
              />
              {errors.phone && (
                <span className={cls("contact--form-error")}>
                  {errors.phone}
                </span>
              )}

              <input
                type="email"
                name="email"
                placeholder="Email *"
                value={form.email}
                onChange={handleChange}
              />
              {errors.email && (
                <span className={cls("contact--form-error")}>
                  {errors.email}
                </span>
              )}

              <input
                type="text"
                name="company"
                placeholder="Công ty *"
                value={form.company}
                onChange={handleChange}
              />
              {errors.company && (
                <span className={cls("contact--form-error")}>
                  {errors.company}
                </span>
              )}

              <textarea
                name="message"
                placeholder="Nội dung"
                value={form.message}
                onChange={handleChange}
              ></textarea>

              <button type="submit">GỬI</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
