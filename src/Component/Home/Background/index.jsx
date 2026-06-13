import classNames from "classnames/bind";
import imgs from "../../../assets/image";
import Style from "./Background.module.scss";
import Icons from "../../Icons";
import LayoutSeeDetail from "../../LayoutSeeDetail";
import { useState } from "react";
import { Value } from "sass";
import featuredTours from "../../../Data/hotTour";
import { NavLink } from "react-router-dom";

const cls = classNames.bind(Style);

const positionStarts = [
  "Hà Nội",
  "TP.Hồ Chí Minh",
  "Đà Nẵng",
  "Tự do di chuyển",
];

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

const timeGos = [
  "Tất cả",
  "Tháng 1",
  "Tháng 2",
  "Tháng 3",
  "Tháng 4",
  "Tháng 5",
  "Tháng 6",
  "Tháng 7",
  "Tháng 8",
  "Tháng 9",
  "Tháng 10",
  "Tháng 11",
  "Tháng 12",
];

function Background() {
  const [isSelectOption, setIsSelectOption] = useState(false);
  const [positionStartValue, setPositionStartValue] = useState(
    positionStarts[0]
  );
  const [positionEndValue, setPositionEndValue] = useState("");
  const [positionEndError, setPositionEndError] = useState("");
  const [layoutTime, setLayoutTime] = useState(false);
  const [timeGo, setTimeGo] = useState(timeGos[0]);
  const [openListTour, setOpenListTour] = useState(false);
  const [listTour, setListTour] = useState([]);

  const handleSearchTour = () => {
    if (!positionEndValue) {
      setPositionEndError("Vui lòng chọn điểm đến trước khi tìm kiếm.");
      return;
    }

    const selectedMonth =
      timeGo === "Tất cả" ? null : Number(timeGo.replace("Tháng ", ""));

    const result = featuredTours.filter((tour) => {
      const matchStart = tour.departures?.some(
        (departure) => departure.from === positionStartValue
      );

      const matchDestination =
        tour.destinationProvince === positionEndValue ||
        tour.destinations?.includes(positionEndValue);

      const matchTime =
        selectedMonth === null || tour.availableMonths?.includes(selectedMonth);

      return matchStart && matchDestination && matchTime;
    });

    setListTour(result);
    setOpenListTour(true);
  };

  return (
    <div
      className={cls("background")}
      style={{ backgroundImage: `url(${imgs.bg1})` }}
    >
      <div className={cls("background--content")}>
        <div className={cls("background--content-wrapper")}>
          <span className={cls("background--content-label")}>Điểm bắt đầu</span>

          <select
            className={cls("item--start")}
            value={positionStartValue}
            onChange={(e) => setPositionStartValue(e.target.value)}
          >
            {positionStarts.map((item, index) => (
              <option value={item} key={index}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className={cls("background--content-wrapper")}>
          <span className={cls("background--content-label")}>Điểm đến</span>

          <input
            className={cls("item--select")}
            type="text"
            placeholder="Chọn điểm đến"
            value={positionEndValue}
            onClick={() => setIsSelectOption(true)}
            readOnly
            style={{ borderColor: positionEndError ? "red" : undefined }}
          />
          {positionEndError && (
            <p style={{ color: "red", marginTop: "4px", fontSize: "1.4rem" }}>
              {positionEndError}
            </p>
          )}

          <LayoutSeeDetail
            title="Chọn điểm đến"
            open={isSelectOption}
            onClose={() => setIsSelectOption(false)}
          >
            <div className={cls("positionEnd--detail")}>
              {positionEnds.map((item, index) => (
                <div className={cls("positionEnd--detail-wrapper")} key={index}>
                  <h3 className={cls("positionEnd--detail-head")}>
                    {item.region}
                  </h3>

                  <ul className={cls("positionEnd--detail-list")}>
                    {item.items.map((value, i) => (
                      <li
                        className={cls("positionEnd--detail-item")}
                        key={i}
                        onClick={() => {
                          setIsSelectOption(false);
                          setPositionEndValue(value);
                          setPositionEndError("");
                        }}
                      >
                        {value}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </LayoutSeeDetail>
        </div>

        <div className={cls("background--content-wrapper")}>
          <span className={cls("background--content-label")}>Thời điểm đi</span>

          <input
            className={cls("item--select")}
            type="text"
            value={timeGo}
            readOnly
            onClick={() => setLayoutTime(true)}
          />

          <LayoutSeeDetail
            title="Chọn thời gian khởi hành"
            open={layoutTime}
            onClose={() => setLayoutTime(false)}
          >
            <ul className={cls("timeGo--list")}>
              {timeGos.map((item, index) => (
                <li
                  className={cls("timeGo--list-item")}
                  onClick={() => {
                    setLayoutTime(false);
                    setTimeGo(item);
                  }}
                  key={index}
                >
                  {item}
                </li>
              ))}
            </ul>
          </LayoutSeeDetail>
        </div>

        <div className={cls("background--content-wrapper")}>
          <button
            className={`global--button ${cls("item--btn-submit")}`}
            onClick={handleSearchTour}
          >
            <Icons name="search" />
            Tìm kiếm
          </button>
        </div>

        <LayoutSeeDetail
          title={"Danh sách tour phù hợp"}
          open={openListTour}
          onClose={() => setOpenListTour(false)}
        >
          <div className={cls("listTour")}>
            {listTour.length > 0 ? (
              listTour.map((tour) => {
                const selectedDeparture = tour.departures?.find(
                  (item) => item.from === positionStartValue
                );

                return (
                  <div key={tour.id} className={cls("listTour--item")}>
                    <div className={cls("listTour--imageWrap")}>
                      <img
                        src={tour.image}
                        alt={tour.title}
                        className={cls("listTour--image")}
                      />
                    </div>

                    <div className={cls("listTour--content")}>
                      <h3 className={cls("listTour--title")}>{tour.title}</h3>

                      <div className={cls("listTour--info")}>
                        <div className={cls("listTour--labels")}>
                          <p>
                            <Icons
                              name="code"
                              className={cls("listTour--icon")}
                            />
                            Mã tour
                          </p>

                          <p>
                            <Icons
                              name="location"
                              className={cls("listTour--icon")}
                            />
                            Nơi khởi hành
                          </p>
                        </div>

                        <div className={cls("listTour--values")}>
                          <p>{tour.code}</p>
                          <p>{selectedDeparture?.from || tour.departure}</p>
                        </div>
                      </div>

                      <div className={cls("listTour--bottom")}>
                        <div>
                          <del className={cls("listTour--oldPrice")}>
                            {selectedDeparture?.oldPrice || tour.oldPrice}đ
                          </del>

                          <p className={cls("listTour--price")}>
                            Giá từ:{" "}
                            <strong>
                              {selectedDeparture?.price || tour.price}đ
                            </strong>
                          </p>
                        </div>

                        <NavLink to="/detail">
                          <button className={cls("listTour--detailBtn")}>
                            XEM CHI TIẾT
                          </button>
                        </NavLink>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <p className={cls("listTour--empty")}>
                Không tìm thấy tour phù hợp.
              </p>
            )}
          </div>
        </LayoutSeeDetail>
      </div>
    </div>
  );
}

export default Background;
