import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import classNames from "classnames/bind";
import style from "./Infor.module.scss";
import tourDetailData from "../../../Data/detailsTour";

const cls = classNames.bind(style);

// Chỉ giới hạn tổng Người lớn + Trẻ em
const MAX_ADULT_AND_CHILD = 6;

const DISCOUNT_CODES = [
  {
    code: "TRANS10",
    percent: 10,
    active: true,
  },
  {
    code: "SUMMER15",
    percent: 15,
    active: true,
  },
  {
    code: "VIP20",
    percent: 20,
    active: true,
  },
];

const passengerOptions = [
  {
    key: "adult",
    title: "Người lớn",
    desc: "Trên 12 tuổi",
  },
  {
    key: "child",
    title: "Trẻ em",
    desc: "Từ 11 đến dưới 12 tuổi",
  },
  {
    key: "smallChild",
    title: "Trẻ nhỏ",
    desc: "Từ 5 đến 11 tuổi",
  },
  {
    key: "baby",
    title: "Em bé",
    desc: "Từ 2 đến 5 tuổi",
  },
  {
    key: "infant",
    title: "Sơ sinh",
    desc: "Dưới 2 tuổi",
  },
  {
    key: "singleRoom",
    title: "Phòng đơn",
    desc: "Phụ thu phòng đơn",
  },
];

function Infor() {
  const navigate = useNavigate();

  const [bookingTour] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem("bookingData")) || null;
    } catch (error) {
      return null;
    }
  });

  const selectedTour = bookingTour || tourDetailData;

  const [contactInfo, setContactInfo] = useState({
    fullName: "",
    phone: "",
    email: "",
    address: "",
  });

  const [passengers, setPassengers] = useState({
    adult: 1,
    child: 0,
    smallChild: 0,
    baby: 0,
    infant: 0,
    singleRoom: 0,
  });

  const [errors, setErrors] = useState({});
  const [couponValue, setCouponValue] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponMessage, setCouponMessage] = useState("");
  const [agreeTerm, setAgreeTerm] = useState(false);
  const [showFullTerm, setShowFullTerm] = useState(false);

  const tourTitle = selectedTour.title || tourDetailData.title;

  const tourCode = selectedTour.code || tourDetailData.code;

  const startPlace =
    selectedTour.locationStart ||
    selectedTour.loactionStrart ||
    tourDetailData.loactionStrart;

  const duration = selectedTour.times || tourDetailData.times;

  const startDate =
    selectedTour.startDate ||
    selectedTour.start ||
    tourDetailData.startDate ||
    "";

  const endDate =
    selectedTour.endDate || selectedTour.end || tourDetailData.endDate || "";

  function convertPrice(value) {
    if (typeof value === "number") return value;
    if (!value) return 0;

    return Number(String(value).replace(/[^\d]/g, ""));
  }

  const priceInfoList = Array.isArray(selectedTour.priceInfo)
    ? selectedTour.priceInfo
    : [];

  function getPriceByLabel(label) {
    const priceItem = priceInfoList.find((item) => item.label === label);

    return convertPrice(priceItem?.price);
  }

  const basePrice =
    getPriceByLabel("Người lớn") ||
    convertPrice(selectedTour.price) ||
    convertPrice(selectedTour.adultPrice) ||
    0;

  const prices = useMemo(() => {
    return {
      adult: getPriceByLabel("Người lớn") || basePrice,
      child: getPriceByLabel("Trẻ em") || basePrice,
      smallChild: getPriceByLabel("Trẻ nhỏ") || Math.round(basePrice * 0.85),
      baby: getPriceByLabel("Em bé") || Math.round(basePrice * 0.85),
      infant: getPriceByLabel("Sơ sinh") || Math.round(basePrice * 0.3),
      singleRoom: getPriceByLabel("Phụ thu phòng đơn") || 0,
    };
  }, [selectedTour]);

  const totalAdultAndChild = passengers.adult + passengers.child;

  const totalPassengers =
    passengers.adult +
    passengers.child +
    passengers.smallChild +
    passengers.baby +
    passengers.infant;

  const subtotal = useMemo(() => {
    return (
      passengers.adult * prices.adult +
      passengers.child * prices.child +
      passengers.smallChild * prices.smallChild +
      passengers.baby * prices.baby +
      passengers.infant * prices.infant +
      passengers.singleRoom * prices.singleRoom
    );
  }, [passengers, prices]);

  const discountAmount = appliedCoupon
    ? Math.round((subtotal * appliedCoupon.percent) / 100)
    : 0;

  const totalPrice = subtotal - discountAmount;

  function formatCurrency(value) {
    return new Intl.NumberFormat("vi-VN").format(value) + " đ";
  }

  function validateContact(name, value) {
    const currentValue = value.trim();

    if (!currentValue) {
      return "Trường này không được để trống";
    }

    if (name === "phone" && !/^0\d{9}$/.test(currentValue)) {
      return "Số điện thoại phải gồm 10 số và bắt đầu bằng 0";
    }

    if (name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(currentValue)) {
      return "Email không đúng định dạng";
    }

    return "";
  }

  function handleChangeContact(e) {
    const { name, value } = e.target;

    setContactInfo((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: validateContact(name, value),
      }));
    }
  }

  function handleBlurContact(e) {
    const { name, value } = e.target;

    setErrors((prev) => ({
      ...prev,
      [name]: validateContact(name, value),
    }));
  }

  function canChangePassenger(type, value) {
    const nextPassengers = {
      ...passengers,
      [type]: passengers[type] + value,
    };

    if (nextPassengers[type] < 0) return false;

    if (type === "adult" && nextPassengers.adult < 1) return false;

    if (type === "adult" || type === "child") {
      const nextAdultAndChild = nextPassengers.adult + nextPassengers.child;

      if (nextAdultAndChild > MAX_ADULT_AND_CHILD) return false;

      return true;
    }

    if (type === "smallChild") {
      return nextPassengers.smallChild <= nextPassengers.adult * 2;
    }

    if (type === "baby") {
      return nextPassengers.baby <= nextPassengers.adult;
    }

    if (type === "infant") {
      return nextPassengers.infant <= nextPassengers.adult;
    }

    if (type === "singleRoom") {
      return (
        nextPassengers.singleRoom <= nextPassengers.adult + nextPassengers.child
      );
    }

    return true;
  }

  function handleChangePassenger(type, value) {
    if (!canChangePassenger(type, value)) return;

    setPassengers((prev) => {
      const next = {
        ...prev,
        [type]: prev[type] + value,
      };

      next.smallChild = Math.min(next.smallChild, next.adult * 2);
      next.baby = Math.min(next.baby, next.adult);
      next.infant = Math.min(next.infant, next.adult);
      next.singleRoom = Math.min(next.singleRoom, next.adult + next.child);

      return next;
    });
  }

  function handleApplyCoupon() {
    const code = couponValue.trim().toUpperCase();

    if (!code) {
      setAppliedCoupon(null);
      setCouponMessage("Vui lòng nhập mã giảm giá");
      return;
    }

    const coupon = DISCOUNT_CODES.find(
      (item) => item.code === code && item.active
    );

    if (!coupon) {
      setAppliedCoupon(null);
      setCouponMessage("Mã giảm giá không hợp lệ");
      return;
    }

    setAppliedCoupon(coupon);
    setCouponMessage(`Áp mã thành công, giảm ${coupon.percent}%`);
  }

  const isContactValid = Object.entries(contactInfo).every(([key, value]) => {
    return validateContact(key, value) === "";
  });

  const canPayment = isContactValid && agreeTerm;

  function handlePayment() {
    const newErrors = {};

    Object.entries(contactInfo).forEach(([key, value]) => {
      const errorMessage = validateContact(key, value);

      if (errorMessage) {
        newErrors[key] = errorMessage;
      }
    });

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0 || !agreeTerm) return;

    const paymentData = {
      tour: {
        id: selectedTour.id,
        code: tourCode,
        title: tourTitle,
        locationStart: startPlace,
        times: duration,
        startDate,
        endDate,
      },

      contactInfo,

      passengers,

      passengerDetail: passengerOptions.map((item) => ({
        key: item.key,
        title: item.title,
        quantity: passengers[item.key],
        price: prices[item.key],
        total: passengers[item.key] * prices[item.key],
      })),

      coupon: appliedCoupon,

      money: {
        subtotal,
        discountAmount,
        totalPrice,
      },
    };

    sessionStorage.setItem("paymentData", JSON.stringify(paymentData));

    navigate("/booking/pay");
  }

  return (
    <div className={cls("infor")}>
      <div className={cls("infor--container")}>
        <h1 className={cls("heading")}>
          ĐẶT TOUR: <span>{tourTitle}</span>
        </h1>

        <div className={cls("step")}>
          <div className={cls("step--item", "active")}>1. Nhập thông tin</div>
          <span></span>
          <div className={cls("step--item")}>2. Thanh toán</div>
          <span></span>
          <div className={cls("step--item")}>3. Hoàn tất</div>
        </div>

        <div className={cls("layout")}>
          <div className={cls("main")}>
            <section className={cls("section")}>
              <h2 className={cls("section--title")}>THÔNG TIN LIÊN HỆ</h2>

              <div className={cls("form")}>
                <div className={cls("form--group")}>
                  <label>
                    Họ tên <span>*</span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    placeholder="Nhập họ và tên"
                    value={contactInfo.fullName}
                    onChange={handleChangeContact}
                    onBlur={handleBlurContact}
                  />
                  {errors.fullName && (
                    <p className={cls("error")}>{errors.fullName}</p>
                  )}
                </div>

                <div className={cls("form--group")}>
                  <label>
                    Điện thoại <span>*</span>
                  </label>
                  <input
                    type="text"
                    name="phone"
                    placeholder="Nhập số điện thoại"
                    value={contactInfo.phone}
                    onChange={handleChangeContact}
                    onBlur={handleBlurContact}
                  />
                  {errors.phone && (
                    <p className={cls("error")}>{errors.phone}</p>
                  )}
                </div>

                <div className={cls("form--group")}>
                  <label>
                    Email <span>*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="sample@gmail.com"
                    value={contactInfo.email}
                    onChange={handleChangeContact}
                    onBlur={handleBlurContact}
                  />
                  {errors.email && (
                    <p className={cls("error")}>{errors.email}</p>
                  )}
                </div>

                <div className={cls("form--group")}>
                  <label>
                    Địa chỉ <span>*</span>
                  </label>
                  <input
                    type="text"
                    name="address"
                    placeholder="Nhập địa chỉ"
                    value={contactInfo.address}
                    onChange={handleChangeContact}
                    onBlur={handleBlurContact}
                  />
                  {errors.address && (
                    <p className={cls("error")}>{errors.address}</p>
                  )}
                </div>
              </div>
            </section>

            <section className={cls("section")}>
              <h2 className={cls("section--title")}>HÀNH KHÁCH</h2>

              <div className={cls("passenger")}>
                {passengerOptions.map((item) => (
                  <div className={cls("passenger--item")} key={item.key}>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.desc}</p>
                    </div>

                    <div className={cls("quantity")}>
                      <button
                        type="button"
                        disabled={!canChangePassenger(item.key, 1)}
                        onClick={() => handleChangePassenger(item.key, 1)}
                      >
                        +
                      </button>

                      <strong>{passengers[item.key]}</strong>

                      <button
                        type="button"
                        disabled={!canChangePassenger(item.key, -1)}
                        onClick={() => handleChangePassenger(item.key, -1)}
                      >
                        −
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className={cls("note")}>
                <p>
                  * Tổng số <b>Người lớn + Trẻ em</b> tối đa là{" "}
                  <b>{MAX_ADULT_AND_CHILD}</b> người.
                </p>
                <p>
                  * Mỗi <b>1 người lớn</b> được thêm tối đa <b>2 trẻ nhỏ</b>,{" "}
                  <b>1 em bé</b> và <b>1 sơ sinh</b>. Các nhóm này không tính
                  vào giới hạn 6 người phía trên.
                </p>
                <p>
                  * Phòng đơn tối đa theo tổng số <b>Người lớn + Trẻ em</b>.
                </p>
              </div>
            </section>

            <section className={cls("term")}>
              <h2>
                QUÝ KHÁCH VUI LÒNG ĐỌC KỸ VÀ ĐỒNG THUẬN VỚI CÁC ĐIỀU KHOẢN TRƯỚC
                KHI HOÀN TẤT QUY TRÌNH ĐẶT CHỖ VÀ THANH TOÁN TRỰC TUYẾN.
              </h2>

              <div className={cls("term--content")}>
                <h3>ĐIỀU 1: ĐỊNH NGHĨA VÀ DIỄN GIẢI</h3>

                <ol>
                  <li>
                    <b>Khách Hàng:</b> Là cá nhân/chủ thể đề nghị và ký kết Hợp
                    đồng cung cấp dịch vụ du lịch với TransViet Travel.
                  </li>
                  <li>
                    <b>TransViet Travel:</b> Là đơn vị cung cấp chương trình du
                    lịch theo Hợp đồng này.
                  </li>
                </ol>

                {showFullTerm && (
                  <div className={cls("term--more")}>
                    <p>
                      Khách hàng cần cung cấp thông tin chính xác khi đặt tour.
                      Mọi thay đổi liên quan đến hành trình, hành khách hoặc
                      dịch vụ phát sinh cần được thông báo và xác nhận theo quy
                      định của TransViet.
                    </p>

                    <p>
                      Việc thanh toán được hiểu là khách hàng đã đọc, hiểu và
                      đồng ý với các điều khoản, chính sách hủy đổi, hoàn tiền
                      và các quy định liên quan đến chương trình tour.
                    </p>
                  </div>
                )}

                <button
                  type="button"
                  className={cls("seeMore")}
                  onClick={() => setShowFullTerm(!showFullTerm)}
                >
                  {showFullTerm ? "Thu gọn ↑" : "Xem thêm ↓"}
                </button>
              </div>

              <label className={cls("checkbox")}>
                <input
                  type="checkbox"
                  checked={agreeTerm}
                  onChange={(e) => setAgreeTerm(e.target.checked)}
                />
                Tôi đã đọc và đồng ý với nội dung Điều khoản của TransViet.
              </label>
            </section>
          </div>

          <aside className={cls("summary")}>
            <h2>TÓM TẮT TOUR</h2>

            <div className={cls("summary--tour")}>
              <div className={cls("summary--row")}>
                <span>Tour:</span>
                <strong>{tourTitle}</strong>
              </div>

              <div className={cls("summary--row")}>
                <span>Mã tour:</span>
                <strong>{tourCode}</strong>
              </div>
            </div>

            <div className={cls("summary--info")}>
              <p>
                <span>Nơi khởi hành:</span>
                <b>{startPlace}</b>
              </p>

              <p>
                <span>Thời gian:</span>
                <b>{duration}</b>
              </p>

              <p>
                <span>Ngày đi:</span>
                <b>{startDate}</b>
              </p>

              <p>
                <span>Ngày về:</span>
                <b>{endDate}</b>
              </p>
            </div>

            <div className={cls("line")}></div>

            <div className={cls("summary--heading")}>
              <h3>HÀNH KHÁCH</h3>
              <strong>{String(totalPassengers).padStart(2, "0")}</strong>
            </div>

            <div className={cls("priceList")}>
              {passengerOptions.map((item) => {
                if (passengers[item.key] <= 0) return null;

                return (
                  <div className={cls("priceItem")} key={item.key}>
                    <div>
                      <h4>{item.title}</h4>
                      <p>
                        {item.title} {passengers[item.key]}
                      </p>
                    </div>

                    <strong>
                      {formatCurrency(passengers[item.key] * prices[item.key])}
                    </strong>
                  </div>
                );
              })}
            </div>

            <div className={cls("total")}>
              <span>Tạm tính</span>
              <strong>{formatCurrency(subtotal)}</strong>
            </div>

            {appliedCoupon && (
              <div className={cls("discount")}>
                <span>Giảm giá {appliedCoupon.percent}%</span>
                <strong>-{formatCurrency(discountAmount)}</strong>
              </div>
            )}

            <div className={cls("grandTotal")}>
              <span>TỔNG CỘNG</span>
              <strong>{formatCurrency(totalPrice)}</strong>
            </div>

            <div className={cls("coupon")}>
              <label>Mã giảm giá</label>

              <div className={cls("coupon--form")}>
                <input
                  type="text"
                  placeholder="Nhập mã giảm giá"
                  value={couponValue}
                  onChange={(e) => setCouponValue(e.target.value)}
                />

                <button type="button" onClick={handleApplyCoupon}>
                  Áp mã
                </button>
              </div>

              {couponMessage && (
                <p
                  className={cls(
                    "coupon--message",
                    appliedCoupon ? "success" : "fail"
                  )}
                >
                  {couponMessage}
                </p>
              )}
            </div>

            <button
              type="button"
              className={cls("payment")}
              disabled={!canPayment}
              onClick={handlePayment}
            >
              THANH TOÁN
            </button>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default Infor;
