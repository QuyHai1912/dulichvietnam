import classNames from "classnames/bind";
import style from "./FormReflect.module.scss";
import Icons from "../../Icons";

const cls = classNames.bind(style);

function FormReflect() {
  return (
    <div className={cls("formreflect--wrapper")}>
      <div className={cls("formreflect--container")}>
        <h2 className={cls("formreflect--heading")}>LIÊN HỆ</h2>
        <p className={cls("formreflect--text")}>
          Quý khách vui lòng điền thông tin vào mẫu bên dưới và gửi những góp ý,
          thắc mắc cho TransViet. Chúng tôi sẽ phản hồi email của Quý khách
          trong thời gian sớm nhất.
        </p>
        <div className={cls("formreflect--wrapper")}>
          <div className={cls("formreflect--wrapper-item")}>
            <h3>TP. Hồ Chí minh</h3>
            <p>
              <Icons name="location" /> 82 Võ Văn Tần, Phường Xuân Hòa, TP.HCM
            </p>
            <p>
              <Icons name="message" /> dulich.sgn@transviet.com
            </p>
            <p>
              <Icons name="phone" /> (028)7305 7939
            </p>
          </div>
          <div className={cls("formreflect--wrapper-item")}>
            <h3>HÀ NỘI</h3>
            <p>
              <Icons name="location" /> 9 Đào Duy Anh, Phường Kim Liên, Hà Nội
            </p>
            <p>
              <Icons name="message" /> dulich.han@transviet.com
            </p>
            <p>
              <Icons name="phone" /> (024)7305 7939
            </p>
          </div>
        </div>

        <form className={cls("formreflect--form")}>
          <div className={cls("formreflect--row")}>
            <input type="text" placeholder="Họ và tên *" />
            <input type="text" placeholder="Số điện thoại" />
          </div>

          <div className={cls("formreflect--row")}>
            <input type="email" placeholder="Email *" />
            <input type="text" placeholder="Địa chỉ" />
          </div>

          <textarea placeholder="Nội dung"></textarea>

          <button type="submit">GỬI</button>
        </form>
      </div>
    </div>
  );
}

export default FormReflect;
