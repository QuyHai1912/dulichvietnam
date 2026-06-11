import classNames from "classnames/bind";
import style from "./Event.module.scss";
import Icons from "../../Icons";

const cls = classNames.bind(style);

function Event() {
  return (
    <div className={cls("event--wrapper")}>
      <div className={cls("event--container")}>
        <h2 className={cls("event--heading")}>THÔNG TIN SỰ KIỆN</h2>

        <div className={cls("event--row")}>
          {/* 1. SỐ NGƯỜI THAM DỰ */}
          <div className={cls("event--box")}>
            <h3 className={cls("event--box-heading")}>
              <Icons className={cls("event--box-icon")} name="team" /> SỐ NGƯỜI
              THAM DỰ
            </h3>
            <div className={cls("event--options")}>
              {[
                "15-20 người",
                "21-30 người",
                "31-40 người",
                "Trên 40 người",
              ].map((opt, i) => (
                <label key={i}>
                  <input type="radio" name="participants" />
                  {opt}
                </label>
              ))}
            </div>
          </div>

          {/* 2. SỰ KIỆN ĐI KÈM */}
          <div className={cls("event--box")}>
            <h3 className={cls("event--box-heading")}>
              <Icons className={cls("event--box-icon")} name="idea" /> SỰ KIỆN
              ĐI KÈM
            </h3>
            <div className={cls("event--options")}>
              {[
                "Teambuilding",
                "Galadinner",
                "Hội nghị",
                "Hội thảo",
                "Tiệc theo chủ đề",
                "Lễ kỷ niệm",
                "Sự kiện khác",
              ].map((opt, i) => (
                <label key={i}>
                  <input type="radio" name="extras" />
                  {opt}
                </label>
              ))}
            </div>
            <textarea placeholder="Vui lòng điền vào..."></textarea>
          </div>
        </div>

        {/* 3. Ý TƯỞNG VỀ CHUYẾN ĐI */}
        <div className={cls("event--box-full")}>
          <h3 className={cls("event--box-heading")}>
            <Icons className={cls("event--box-icon")} name="lightbulb" /> Ý
            TƯỞNG VỀ CHUYẾN ĐI{" "}
            <span>(thời gian, địa điểm, hoạt động, lưu ý đặc biệt…)</span>
          </h3>
          <textarea placeholder="Vui lòng điền vào..."></textarea>
        </div>

        <button className={cls("event--submit")}>GỬI YÊU CẦU</button>
      </div>
    </div>
  );
}

export default Event;
