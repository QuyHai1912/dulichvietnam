import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import classNames from "classnames/bind";
import style from "./Complete.module.scss";

const cls = classNames.bind(style);

function Complete() {
  const navigate = useNavigate();

  const completedBooking = useMemo(() => {
    try {
      return JSON.parse(sessionStorage.getItem("completedBooking"));
    } catch (error) {
      return null;
    }
  }, []);

  function formatCurrency(value) {
    return new Intl.NumberFormat("vi-VN").format(value || 0) + " đ";
  }

  function formatDateTime(value) {
    if (!value) return "";

    return new Date(value).toLocaleString("vi-VN", {
      hour: "2-digit",
      minute: "2-digit",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  }

  if (!completedBooking) {
    return (
      <div className={cls("complete")}>
        <div className={cls("complete--empty")}>
          <h2>Không tìm thấy thông tin đặt tour</h2>
          <p>Vui lòng quay lại chọn tour và thực hiện đặt tour.</p>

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
    payment,
    createdAt,
  } = completedBooking;

  const activePassengers = passengerDetail.filter((item) => item.quantity > 0);

  const totalPassenger = activePassengers.reduce((total, item) => {
    if (item.key === "singleRoom") return total;

    return total + item.quantity;
  }, 0);

  const bookingCode = `BK-${tour.code}-${contactInfo.phone}`;

  return (
    <div className={cls("complete")}>
      <div className={cls("complete--container")}>
        <h1 className={cls("heading")}>
          <span>ĐẶT TOUR:</span> {tour.title}
        </h1>

        <div className={cls("step")}>
          <div className={cls("step--item", "done")}>1. Nhập thông tin</div>
          <span></span>
          <div className={cls("step--item", "done")}>2. Thanh toán</div>
          <span></span>
          <div className={cls("step--item", "active")}>3. Hoàn tất</div>
        </div>

        <div className={cls("successBox")}>
          <div className={cls("successIcon")}>✓</div>

          <h2>Đặt tour thành công</h2>

          <p>
            Cảm ơn Quý khách đã đặt tour tại TransViet. Thông tin thanh toán của
            Quý khách đã được ghi nhận và đang chờ xác nhận.
          </p>

          <div className={cls("bookingCode")}>
            <span>Mã đặt tour</span>
            <b>{bookingCode}</b>
          </div>
        </div>

        <div className={cls("layout")}>
          <div className={cls("left")}>
            <section className={cls("card")}>
              <h2 className={cls("card--title")}>THÔNG TIN TOUR</h2>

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
              <h2 className={cls("card--title")}>HÀNH KHÁCH</h2>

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
          </div>

          <aside className={cls("right")}>
            <div className={cls("summaryBox")}>
              <h2>TÓM TẮT ĐẶT TOUR</h2>

              <div className={cls("status")}>
                <span>Trạng thái</span>
                <b>Chờ xác nhận</b>
              </div>

              <div className={cls("summaryList")}>
                <div>
                  <span>Mã đặt tour</span>
                  <b>{bookingCode}</b>
                </div>

                <div>
                  <span>Ngày đặt</span>
                  <b>{formatDateTime(createdAt)}</b>
                </div>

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
                    <span>Giảm giá {coupon.percent}%</span>
                    <b>-{formatCurrency(money.discountAmount)}</b>
                  </div>
                )}

                <div>
                  <span>Tổng giá tour</span>
                  <b>{formatCurrency(money.totalPrice)}</b>
                </div>
              </div>

              <div className={cls("paymentInfo")}>
                <h3>THANH TOÁN</h3>

                <div>
                  <span>Hình thức</span>
                  <b>{payment.label}</b>
                </div>

                <div>
                  <span>Số tiền đã chuyển</span>
                  <b>{formatCurrency(payment.paymentAmount)}</b>
                </div>

                {payment.remainingAmount > 0 && (
                  <div>
                    <span>Còn lại</span>
                    <b>{formatCurrency(payment.remainingAmount)}</b>
                  </div>
                )}

                <div>
                  <span>Nội dung CK</span>
                  <b>{payment.transferContent}</b>
                </div>
              </div>

              <div className={cls("notice")}>
                <p>
                  Nhân viên tư vấn sẽ liên hệ với Quý khách để xác nhận thanh
                  toán và hoàn tất thủ tục đặt tour trong thời gian sớm nhất.
                </p>
              </div>

              <button
                type="button"
                className={cls("primaryBtn")}
                onClick={() => navigate("/")}
              >
                VỀ TRANG CHỦ
              </button>

              <button
                type="button"
                className={cls("secondaryBtn")}
                onClick={() => navigate("/booked")}
              >
                XEM TOUR ĐÃ ĐẶT
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default Complete;
