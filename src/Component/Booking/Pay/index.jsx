import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import classNames from "classnames/bind";
import style from "./Pay.module.scss";
import imgs from "../../../assets/image";

const cls = classNames.bind(style);

function Pay() {
  const navigate = useNavigate();
  const [paymentType, setPaymentType] = useState("full");

  const paymentData = useMemo(() => {
    try {
      return JSON.parse(sessionStorage.getItem("paymentData"));
    } catch (error) {
      return null;
    }
  }, []);

  function formatCurrency(value) {
    return new Intl.NumberFormat("vi-VN").format(value || 0) + " đ";
  }

  if (!paymentData) {
    return (
      <div className={cls("pay")}>
        <div className={cls("pay--empty")}>
          <h2>Không tìm thấy thông tin thanh toán</h2>
          <p>Vui lòng quay lại chọn tour và nhập thông tin đặt tour.</p>

          <button type="button" onClick={() => navigate("/")}>
            Quay về trang chủ
          </button>
        </div>
      </div>
    );
  }

  const {
    tour,
    contactInfo,
    passengerDetail = [],
    coupon,
    money,
  } = paymentData;

  const activePassengers = passengerDetail.filter((item) => item.quantity > 0);

  const totalPassenger = activePassengers.reduce((total, item) => {
    if (item.key === "singleRoom") return total;
    return total + item.quantity;
  }, 0);

  const paymentPercent = paymentType === "full" ? 1 : 0.5;
  const paymentAmount = Math.round(money.totalPrice * paymentPercent);
  const remainingAmount = money.totalPrice - paymentAmount;

  const paymentLabel =
    paymentType === "full" ? "Thanh toán 100%" : "Cọc trước 50%";

  const transferContent =
    paymentType === "full"
      ? `${tour.code}-${contactInfo.phone}-TT100`
      : `${tour.code}-${contactInfo.phone}-COC50`;

  function handleConfirmPayment() {
    const completedBooking = {
      ...paymentData,

      payment: {
        method: "QR_CODE",
        type: paymentType,
        label: paymentLabel,
        percent: paymentPercent,
        paymentAmount,
        remainingAmount,
        transferContent,
        status: "pending_confirm",
      },

      createdAt: new Date().toISOString(),
    };

    sessionStorage.setItem(
      "completedBooking",
      JSON.stringify(completedBooking)
    );

    alert("Cảm ơn bạn. Thông tin thanh toán đã được ghi nhận tạm thời.");
    navigate("/booking/complete");
  }

  return (
    <div className={cls("pay")}>
      <div className={cls("pay--container")}>
        <h1 className={cls("heading")}>
          <span>ĐẶT TOUR:</span> {tour.title}
        </h1>

        <div className={cls("step")}>
          <div className={cls("step--item", "done")}>1. Nhập thông tin</div>
          <span></span>
          <div className={cls("step--item", "active")}>2. Thanh toán</div>
          <span></span>
          <div className={cls("step--item")}>3. Hoàn tất</div>
        </div>

        <div className={cls("layout")}>
          <div className={cls("left")}>
            <section className={cls("card")}>
              <h2 className={cls("card--title")}>THÔNG TIN TOUR ĐÃ ĐẶT</h2>

              <div className={cls("infoList")}>
                <div className={cls("infoRow")}>
                  <span>Tên tour</span>
                  <b>{tour.title}</b>
                </div>

                <div className={cls("infoRow")}>
                  <span>Mã tour</span>
                  <b>{tour.code}</b>
                </div>

                <div className={cls("infoRow")}>
                  <span>Nơi khởi hành</span>
                  <b>{tour.locationStart}</b>
                </div>

                <div className={cls("infoRow")}>
                  <span>Thời gian</span>
                  <b>{tour.times}</b>
                </div>

                <div className={cls("infoRow")}>
                  <span>Ngày đi</span>
                  <b>{tour.startDate}</b>
                </div>

                <div className={cls("infoRow")}>
                  <span>Ngày về</span>
                  <b>{tour.endDate}</b>
                </div>
              </div>
            </section>

            <section className={cls("card")}>
              <h2 className={cls("card--title")}>THÔNG TIN LIÊN HỆ</h2>

              <div className={cls("infoList")}>
                <div className={cls("infoRow")}>
                  <span>Họ tên</span>
                  <b>{contactInfo.fullName}</b>
                </div>

                <div className={cls("infoRow")}>
                  <span>Số điện thoại</span>
                  <b>{contactInfo.phone}</b>
                </div>

                <div className={cls("infoRow")}>
                  <span>Email</span>
                  <b>{contactInfo.email}</b>
                </div>

                <div className={cls("infoRow")}>
                  <span>Địa chỉ</span>
                  <b>{contactInfo.address}</b>
                </div>
              </div>
            </section>

            <section className={cls("card")}>
              <h2 className={cls("card--title")}>DANH SÁCH HÀNH KHÁCH</h2>

              <div className={cls("passengerList")}>
                {activePassengers.map((item) => (
                  <div className={cls("passengerItem")} key={item.key}>
                    <div>
                      <h3>{item.title}</h3>
                      <p>
                        Số lượng: <b>{item.quantity}</b>
                      </p>
                    </div>

                    <strong>{formatCurrency(item.total)}</strong>
                  </div>
                ))}
              </div>
            </section>

            <section className={cls("card")}>
              <h2 className={cls("card--title")}>CHI TIẾT CHI PHÍ</h2>

              <div className={cls("money")}>
                <div>
                  <span>Tổng hành khách</span>
                  <b>{String(totalPassenger).padStart(2, "0")}</b>
                </div>

                <div>
                  <span>Tạm tính</span>
                  <b>{formatCurrency(money.subtotal)}</b>
                </div>

                {coupon && (
                  <div>
                    <span>Mã giảm giá {coupon.percent}%</span>
                    <b>-{formatCurrency(money.discountAmount)}</b>
                  </div>
                )}

                <div>
                  <span>Tổng giá tour</span>
                  <b>{formatCurrency(money.totalPrice)}</b>
                </div>

                <div className={cls("money--total")}>
                  <span>Cần thanh toán</span>
                  <b>{formatCurrency(paymentAmount)}</b>
                </div>

                {paymentType === "deposit" && (
                  <div className={cls("remaining")}>
                    <span>Còn lại sau khi cọc</span>
                    <b>{formatCurrency(remainingAmount)}</b>
                  </div>
                )}
              </div>
            </section>
          </div>

          <aside className={cls("right")}>
            <div className={cls("paymentBox")}>
              <h2>THANH TOÁN QUA QR CODE</h2>

              <p className={cls("paymentBox--desc")}>
                Quý khách chọn hình thức thanh toán, sau đó quét mã QR bên dưới
                để hoàn tất giao dịch.
              </p>

              <div className={cls("paymentOption")}>
                <button
                  type="button"
                  className={paymentType === "full" ? cls("activePay") : ""}
                  onClick={() => setPaymentType("full")}
                >
                  <span>Thanh toán 100%</span>
                  <b>{formatCurrency(money.totalPrice)}</b>
                </button>

                <button
                  type="button"
                  className={paymentType === "deposit" ? cls("activePay") : ""}
                  onClick={() => setPaymentType("deposit")}
                >
                  <span>Cọc trước 50%</span>
                  <b>{formatCurrency(Math.round(money.totalPrice * 0.5))}</b>
                </button>
              </div>

              <div className={cls("qrBox")}>
                <img src={imgs.qrCode} alt="QR Code thanh toán" />
              </div>

              <div className={cls("bankInfo")}>
                <div>
                  <span>Hình thức</span>
                  <b>{paymentLabel}</b>
                </div>

                <div>
                  <span>Số tiền CK</span>
                  <b>{formatCurrency(paymentAmount)}</b>
                </div>

                <div>
                  <span>Nội dung CK</span>
                  <b>{transferContent}</b>
                </div>

                {paymentType === "deposit" && (
                  <div>
                    <span>Còn lại</span>
                    <b>{formatCurrency(remainingAmount)}</b>
                  </div>
                )}
              </div>

              <div className={cls("notice")}>
                <p>
                  Lưu ý: Vui lòng chuyển khoản đúng số tiền và đúng nội dung để
                  đơn đặt tour được xác nhận nhanh hơn.
                </p>
              </div>

              <button
                type="button"
                className={cls("confirmBtn")}
                onClick={handleConfirmPayment}
              >
                TÔI ĐÃ THANH TOÁN
              </button>

              <button
                type="button"
                className={cls("backBtn")}
                onClick={() => navigate("/booking/infor")}
              >
                Quay lại chỉnh sửa thông tin
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default Pay;
