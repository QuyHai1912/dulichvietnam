import classNames from "classnames/bind";
import style from "./Details.module.scss";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import tourDetailData from "../../Data/detailsTour";
import { clauseTour } from "../../Data/clauseTour";
import FeatureCard from "../FeatureCard";
import Icons from "../Icons";
import { NavLink } from "react-router-dom";

const cls = classNames.bind(style);

function Details() {
  const [openSchedule, setOpenSchedule] = useState(null);
  const [currentMonthIndex, setCurrentMonthIndex] = useState(0);
  const [selectedDepartureId, setSelectedDepartureId] = useState(null);
  const [dateTravel, setDateTravel] = useState({ start: null, end: null });

  const navigate = useNavigate();

  function handleOpenSchedule(i) {
    setOpenSchedule((prev) => {
      if (prev === i) {
        return null;
      }
      return i;
    });
  }

  function handleDateTravel(item) {
    setDateTravel({
      start: item.start,
      end: item.end,
    });
    setSelectedDepartureId(item.id);
  }

  function handleBookingTour() {
    if (!dateTravel.start || !dateTravel.end) {
      alert("Vui lòng chọn ngày khởi hành trước khi đặt tour");
      return;
    }

    const bookingData = {
      tourId: tourDetailData.id,
      code: tourDetailData.code,
      title: tourDetailData.title,
      locationStart: tourDetailData.loactionStrart,
      times: tourDetailData.times,

      departureId: selectedDepartureId,
      startDate: dateTravel.start,
      endDate: dateTravel.end,

      priceInfo: tourDetailData.priceInfo,
    };

    sessionStorage.setItem("bookingData", JSON.stringify(bookingData));

    navigate("/booking/infor", {
      state: bookingData,
    });
  }

  const selectDepartureMonth =
    tourDetailData.departureSchedule[currentMonthIndex];

  return (
    <div className={cls("detail")}>
      <div className={cls("datail--bg")}>
        <div></div>
        <h2>TOUR MIỀN BẮC: HÀNH TRÌNH DI SẢN VIỆT</h2>
      </div>
      <div className={cls("detail--container")}>
        <div className={cls("detail--container-content")}>
          <p className={cls("detail--content-description")}>
            {tourDetailData.description}
          </p>
          <div className={cls("detail--content-wrapper")}>
            <h4>ĐIỂM NHẤN</h4>
            <ul className={cls("detail--content-highlight")}>
              {tourDetailData.highlights.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
          <div className={cls("detail--content-wrapper")}>
            <h4>LỊCH TRÌNH</h4>
            <ul className={cls("detail--content-schedule")}>
              {tourDetailData.itinerary.map((item, index) => (
                <li key={index}>
                  <button
                    className={cls("detail--schedule-day")}
                    onClick={() => {
                      handleOpenSchedule(index);
                    }}
                  >
                    {`Ngày ${item.day}: ${item.title}`}
                    <span>{item.meals.join("-")}</span>
                  </button>
                  {openSchedule === index && (
                    <ul className={cls("detail--schedule-details")}>
                      {item.content.map((value, i) => (
                        <li key={i}>
                          <b>{value.time}</b>
                          {value.details.map((res, ind) => (
                            <p key={ind}>{res}</p>
                          ))}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div className={cls("detail--content-wrapper")}>
            <h4>LỊCH KHỞI HÀNH</h4>
            <div className={cls("detail--content-departure")}>
              <ul className={cls("detail--departure-months")}>
                {tourDetailData.departureSchedule.map((item, index) => (
                  <li
                    key={index}
                    onClick={() => setCurrentMonthIndex(index)}
                    className={currentMonthIndex === index ? "activeMonth" : ""}
                  >
                    {item.month}
                  </li>
                ))}
              </ul>

              <ul className={cls("detail--departure-days")}>
                {selectDepartureMonth.departures.map((value, i) => (
                  <li
                    key={i}
                    onClick={() => handleDateTravel(value)}
                    className={
                      selectedDepartureId === value.id ? cls("activeDate") : ""
                    }
                  >
                    <p>Bắt đầu: {value.start}</p>
                    <p>Kết thúc: {value.end}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className={cls("detail--content-wrapper")}>
            <h4>THÔNG TIN VỀ CHUYẾN ĐI</h4>
            <div className={cls("detail--content-infor")}>
              {tourDetailData.tripInfo.map((item, index) => (
                <FeatureCard
                  className={cls("detail--infor-card")}
                  key={index}
                  icon={<Icons name={item.icon} />}
                  head={item.title}
                  title={item.content}
                />
              ))}
            </div>
          </div>
          <div className={cls("detail--content-wrapper")}>
            <h4>ĐIỀU KIỆN/ ĐIỀU KHOẢN GIÁ TOUR</h4>
            <div className={cls("detail--proviso-yes")}>
              <h5>{clauseTour.included.title}</h5>
              <ul className={cls("detail--proviso-list")}>
                {clauseTour.included.items.map((item, index) => (
                  <li key={index}>
                    <Icons name="check" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className={cls("detail--proviso-no")}>
              <h5>{clauseTour.excluded.title}</h5>
              <ul className={cls("detail--proviso-list")}>
                {clauseTour.excluded.items.map((item, index) => (
                  <li key={index}>
                    <Icons name="wrong" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className={cls("detail--proviso-child")}>
              <h5>{clauseTour.childPolicy.title}</h5>
              <ul className={cls("detail--proviso-list")}>
                {clauseTour.childPolicy.items.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className={cls("detail--container-result")}>
          <div className={cls("detail--result-wrapper")}>
            <p className={cls("detail--result-title")}>
              <span>
                <Icons name="code" />
                Mã tour
              </span>
              <b>{tourDetailData.code}</b>
            </p>
            <p className={cls("detail--result-title")}>
              <span>
                <Icons name="location" />
                Nơi khởi hành
              </span>
              <b>{tourDetailData.loactionStrart}</b>
            </p>
            <p className={cls("detail--result-title")}>
              <span>
                <Icons name="clock" />
                Thời gian
              </span>
              <b>{tourDetailData.times}</b>
            </p>
            <p className={cls("detail--result-title")}>
              <span>
                <Icons name="idea" />
                Ngày khởi hành
              </span>
              <b>{dateTravel.start}</b>
            </p>
            <p className={cls("detail--result-title")}>
              <span>
                <Icons name="planeArrival" />
                Ngày kết thúc
              </span>
              <b>{dateTravel.end}</b>
            </p>
            <br />
            <h4>Giá tour</h4>
            <ul className={cls("detail--result-price")}>
              {tourDetailData.priceInfo.map((item, index) => (
                <li className={cls("detail--price-item")} key={index}>
                  <span>
                    {item.label} <i>({item.age})</i>
                  </span>
                  <b>
                    {item.price.toLocaleString("vi-VN", {
                      style: "currency",
                      currency: "VND",
                    })}
                  </b>
                </li>
              ))}
            </ul>
            <div className={cls("detail--result-line")}></div>
            <button
              className={cls("detail--result-btn")}
              type="button"
              onClick={handleBookingTour}
            >
              ĐẶT TOUR
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Details;
