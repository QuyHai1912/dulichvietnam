import classNames from "classnames/bind";
import style from "./Preamble.module.scss";

const cls = classNames.bind(style);

function Preamble() {
  return (
    <div className={cls("preamble")}>
      <div className={cls("preamble--background")}></div>
      <div className={cls("preamble--intro")}>
        <div className={cls("preamble--intro-wrapper")}>
          <h2>Có TransViet,</h2>
          <h2>Du lịch trong tầm tay</h2>
        </div>
        <div className={cls("preamble--intro-wrapper")}>
          <p>
            Thành lập từ năm 1996, với kinh nghiệm gần 30 năm hoạt động trong
            lĩnh vực lữ hành, <b style={{ color: "#005792" }}>TransViet</b> tự
            tin đứng trong hàng ngũ TOP 10 Công ty Du lịch dẫn đầu Việt Nam suốt
            nhiều năm qua.
          </p>
          <br />
          <p>
            <b style={{ color: "#005792" }}>TransViet</b> vinh dự được đồng hành
            - phục vụ hơn 10 triệu du khách và không ngừng phát triển.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Preamble;
