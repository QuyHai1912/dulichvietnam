import classNames from "classnames/bind";
import style from "./Footer.module.scss";
import Icons from "../Icons";
import imgs from "../../assets/image";

const cls = classNames.bind(style);

const offices = [
  {
    title: "TP.HỒ CHÍ MINH",
    address: "82 Võ Văn Tần, Phường Xuân Hòa, TP.HCM",
    email: "dulich.sgn@transviet.com",
    phone: "(028)7305 7939",
  },
  {
    title: "HÀ NỘI",
    address: "9 Đào Duy Anh, Phường Kim Liên, Hà Nội",
    email: "dulich.han@transviet.com",
    phone: "(024)7305 7939",
  },
];

const socials = ["facebook", "instagram", "youtube", "tiktok"];
const payments = [imgs.masterCard, imgs.atm, imgs.paypal, imgs.visa];

function Footer() {
  return (
    <footer className={cls("footer")}>
      <div className={cls("footer--content")}>
        <h2 className={cls("footer--heading")}>
          CÔNG TY TNHH DU LỊCH TRẦN VIỆT
        </h2>

        <div className={cls("footer--top")}>
          <div className={cls("footer--office-list")}>
            {offices.map((office, index) => (
              <div key={index} className={cls("footer--office")}>
                <h3 className={cls("footer--title")}>{office.title}</h3>

                <p className={cls("footer--text")}>
                  <span className={cls("footer--icon")}>⌖</span>
                  {office.address}
                </p>

                <p className={cls("footer--text")}>
                  <span className={cls("footer--icon")}>✉</span>
                  {office.email}
                </p>

                <p className={cls("footer--text")}>
                  <span className={cls("footer--icon")}>☎</span>
                  {office.phone}
                </p>
              </div>
            ))}
          </div>

          <div className={cls("footer--info")}>
            <div>
              <h3 className={cls("footer--title")}>THÔNG TIN</h3>

              <a href="/" className={cls("footer--link")}>
                Chính sách thay đổi, chuyển hoặc hủy tour
              </a>

              <a href="/" className={cls("footer--link")}>
                Chính sách thanh toán
              </a>
            </div>

            <div className={cls("footer--time")}>
              <h3 className={cls("footer--title")}>THỜI GIAN MỞ CỬA</h3>

              <ul className={cls("footer--time-list")}>
                <li>
                  <span>Thứ 2-6</span>
                  <strong>08:00 – 17:00</strong>
                </li>

                <li>
                  <span>Thứ 7</span>
                  <strong>08:00 – 12:00</strong>
                </li>
              </ul>
            </div>
          </div>

          <div className={cls("footer--certification")}>
            <h3 className={cls("footer--title")}>CHỨNG NHẬN</h3>

            <div className={cls("footer--cert-list")}>
              <img className={cls("footer--cert-item")} src={imgs.bct} />
              <img className={cls("footer--cert-item")} src={imgs.napas} />
              <img className={cls("footer--cert-item")} src={imgs.dcma} />
            </div>
          </div>
        </div>

        <div className={cls("footer--line")}></div>

        <div className={cls("footer--bottom")}>
          <div>
            <h3 className={cls("footer--title")}>GIẤY PHÉP KINH DOANH</h3>

            <p className={cls("footer--license")}>
              Số GP/No.: 79-217/2021/TCDL-GP LHQT
            </p>
          </div>

          <div>
            <h3
              className={cls("footer--title")}
              style={{ justifyContent: "center", display: "flex" }}
            >
              KẾT NỐI VỚI CHÚNG TÔI
            </h3>

            <div className={cls("footer--socials")}>
              {socials.map((social, index) => (
                <a key={index} href="/" className={cls("footer--social")}>
                  <Icons name={social} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className={cls("footer--title")}>CHẤP NHẬN THANH TOÁN</h3>

            <div className={cls("footer--payments")}>
              {payments.map((payment, index) => (
                <img
                  key={index}
                  className={cls("footer--payments-item")}
                  src={payment}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
