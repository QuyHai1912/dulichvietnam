import classNames from "classnames/bind";
import style from "./OverView.module.scss";
import imgs from "../../../assets/image";

const cls = classNames.bind(style);

function OverView() {
  return (
    <div className={cls("overview")}>
      <div className={cls("overview--wrapper")}>
        {/* Left content */}
        <div className={cls("overview--content")}>
          <h2 className={cls("overview--heading")}>DuLịch theo yêu cầu</h2>
          <p className={cls("overview--text")}>
            Với bề dày thành tích trong quản lý – điều phối đa dạng các loại
            hình sự kiện và được hàng triệu khách hàng trao gửi niềm tin trong
            suốt hơn 25 năm qua, chúng tôi tự tin "hiện thực hóa" mọi ý tưởng
            bạn muốn.
          </p>
          <ul className={cls("overview--list")}>
            <li>
              Sự kiện công ty: tọa đàm, hội thảo, hội chợ, đêm trao giải, lễ
              khai mạc/ khánh thành, tiệc theo chủ đề (Year-End Party, Gala
              Dinner, Staff Party,...), du lịch team building, khen thưởng,...
            </li>
            <li>
              Sự kiện Chính phủ: diễn đàn, hội nghị thượng đỉnh, đại hội, các
              cuộc họp và triển lãm,...
            </li>
            <li>
              Sự kiện giải trí: lễ công chiếu, lễ hội theo chủ đề, liveshow,
              giải đấu thể thao, tiệc hồ bơi,...
            </li>
            <li>
              Và các tour du lịch theo đoàn cho công ty/ đoàn thể/ câu lạc
              bộ,...
            </li>
          </ul>
        </div>

        {/* Right images */}
        <div className={cls("overview--images")}>
          <img
            src={imgs.overView1}
            alt="Du lịch 1"
            className={cls("overview--image", "image--top")}
          />
          <img
            src={imgs.overView2}
            alt="Du lịch 2"
            className={cls("overview--image", "image--middle")}
          />
          <img
            src={imgs.overView3}
            alt="Du lịch 3"
            className={cls("overview--image", "image--bottom")}
          />
        </div>
      </div>
    </div>
  );
}

export default OverView;
