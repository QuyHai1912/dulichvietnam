import classNames from "classnames/bind";
import { useState, useMemo } from "react";
import style from "./HotTour.module.scss";
import featuredTours from "../../../Data/hotTour";
import Icons from "../../Icons";

const cls = classNames.bind(style);

const ITEM_PER_VIEW = 4;
const SLIDE_STEP = 3;
const POPUP_WIDTH = 520;
const GAP = 16;

function HotTour() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hoverTour, setHoverTour] = useState(null);

  const currentMonth = new Date().getMonth() + 1;

  const filteredTours = useMemo(() => {
    return featuredTours.filter((tour) =>
      tour.availableMonths?.includes(currentMonth)
    );
  }, [currentMonth]);
  const maxIndex = Math.max(filteredTours.length - ITEM_PER_VIEW, 0);

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(prev + SLIDE_STEP, maxIndex));
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(prev - SLIDE_STEP, 0));
  };

  const handleMouseEnter = (tour, e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const windowWidth = window.innerWidth;

    const isLeftSide = rect.left + rect.width / 2 < windowWidth / 2;

    const left = isLeftSide ? rect.right + GAP : rect.left - POPUP_WIDTH - GAP;

    setHoverTour({
      tour,
      style: {
        top: rect.top,
        left,
        width: POPUP_WIDTH,
      },
    });
  };

  return (
    <div className={cls("hotTour")}>
      <div className={cls("hotTour--content")}>
        <h2 className={cls("hotTour--head")}>TOUR HOT SALE</h2>

        <div className={cls("hotTour--slider")}>
          <div
            className={cls("hotTour--contain")}
            style={{
              transform: `translateX(calc(-${currentIndex} * ((100% - 72px) / 4 + 24px)))`,
            }}
          >
            {filteredTours.map((item) => (
              <a
                key={item.id}
                className={cls("hotTour--item")}
                onMouseEnter={(e) => handleMouseEnter(item, e)}
                onMouseLeave={() => setHoverTour(null)}
                href=""
              >
                <div className={cls("hotTour--item-top")}>
                  <img
                    src={item.image}
                    className={cls("hotTour--item-img")}
                    alt={item.title}
                  />
                </div>

                <div className={cls("hotTour--item-bot")}>
                  <h4 className={cls("hotTour--bot-head")}>{item.title}</h4>

                  <p className={cls("hotTour--bot-row")}>
                    <span className={cls("hotTour--bot-title")}>
                      <Icons name="code" className={cls("hotTour--bot-icon")} />
                      Mã tour
                    </span>
                    <span className={cls("hotTour--bot-code")}>
                      {item.code}
                    </span>
                  </p>

                  <p className={cls("hotTour--bot-row")}>
                    <span className={cls("hotTour--bot-title")}>
                      <Icons
                        name="location"
                        className={cls("hotTour--bot-icon")}
                      />
                      Nơi khởi hành
                    </span>
                    <span className={cls("hotTour--bot-code")}>
                      {item.departure}
                    </span>
                  </p>

                  <p className={cls("hotTour--bot-row")}>
                    <span className={cls("hotTour--bot-title")}>
                      <Icons
                        name="clock"
                        className={cls("hotTour--bot-icon")}
                      />
                      {item.duration}
                    </span>
                  </p>

                  <div className={cls("hotTour--bot-price")}>
                    <span className={cls("hotTour--bot-oldPrice")}>
                      Giá từ <del>{item.oldPrice}đ</del>
                    </span>

                    <div className={cls("hotTour--bot-row")}>
                      <span className={cls("hotTour--bot-nowPrice")}>
                        {item.price}đ
                      </span>

                      <button className={cls("hotTour--bot-submit")}>
                        Đặt ngay
                      </button>
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className={cls("hotTour--control")}>
          <button
            className={cls("hotTour--control-btn")}
            onClick={handlePrev}
            disabled={currentIndex === 0}
          >
            <Icons name="btnLeft" />
          </button>

          <button
            className={cls("hotTour--control-btn")}
            onClick={handleNext}
            disabled={currentIndex >= maxIndex}
          >
            <Icons name="btnRight" />
          </button>
        </div>

        {hoverTour && (
          <div className={cls("hotTour--preview")} style={hoverTour.style}>
            <div className={cls("hotTour--preview-imgWrap")}>
              <img
                src={hoverTour.tour.image}
                alt={hoverTour.tour.title}
                className={cls("hotTour--preview-img")}
              />
            </div>

            <div className={cls("hotTour--preview-content")}>
              <h3 className={cls("hotTour--preview-title")}>
                {hoverTour.tour.title}
              </h3>
              <p className={cls("hotTour--preview-destinations")}>
                Các điểm đến:
                <b>{hoverTour.tour.destinations.join(" - ")}</b>
              </p>

              <p className={cls("hotTour--preview-highlights")}>
                Hoạt động chính:
                <b>{hoverTour.tour.highlights}</b>
              </p>

              <p className={cls("hotTour--preview-desc")}>
                {hoverTour.tour.description ||
                  "Tour du lịch nổi bật với lịch trình hấp dẫn, dịch vụ chất lượng và nhiều trải nghiệm đáng nhớ."}
              </p>

              <div className={cls("hotTour--preview-price")}>
                <span>Giá từ</span>
                <strong>{hoverTour.tour.price}đ</strong>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default HotTour;
