import classNames from "classnames/bind";
import style from "./Container.module.scss";
import imgs from "../../../assets/image";
import { partners, services, service2s } from "../../../assets/image";

const cls = classNames.bind(style);

function Container() {
  return (
    <div className={cls("container")}>
      <div className={cls("container--content")}>
        <div className={cls("content--certifi")}>
          <div className={cls("content--certifi-title")}>
            <h2>
              <span>TOP 10</span> CÔNG TY DU LỊCH HÀNG ĐẦU VIỆT NAM
            </h2>
            <br />
            <p>
              Vinh dự nhận nhiều bằng khen vì những đóng góp tích cực vào sự
              phát triển của ngành du lịch từ Tổng cục Du lịch Việt Nam và các
              cơ quan Nhà nước khác.
            </p>
          </div>
          <div className={cls("content--certifi-imgs")}>
            <img src={imgs.introduce8} />
            <img src={imgs.introduce7} />
          </div>
        </div>
        <div className={cls("content--partner")}>
          <h2>ĐỐI TÁC CHIẾN LƯỢC CỦA CÁC TỔNG CỤC DU LỊCH</h2>
          <ul>
            {partners.map((item, index) => (
              <li>
                <img src={item.img} />
                <p>{item.title}</p>
              </li>
            ))}
          </ul>
          <img
            className={cls("content--partner-img")}
            src={imgs.introduceAirLine}
          />
        </div>
        <div className={cls("content--service")}>
          <div className={cls("content--service-top")}>
            <div className={cls("content--service-head")}>
              <h3>
                DỊCH VỤ <br />
                TRANSVIET CUNG CẤP
              </h3>
            </div>
            <div className={cls("content--service-lists")}>
              {services.map((item, index) => (
                <div>
                  <img src={item.img} />
                  <div>
                    <h3>{item.head}</h3>
                    <p>{item.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className={cls("content--service-bottom")}>
            {service2s.map((item, index) => (
              <div>
                <img src={item.img} />
                <div>
                  <h3>{item.head}</h3>
                  <p>{item.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Container;
