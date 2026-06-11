import { useState } from "react";
import classNames from "classnames/bind";
import style from "./Booked.module.scss";

const cls = classNames.bind(style);

const bookedTours = [
  {
    id: 1,
    bookingCode: "TV202606A01",
    userKey: "khach@example.com",
    customerName: "Nguyễn Văn A",
    phone: "0987654321",
    tourName: "Đà Nẵng - Hội An - Huế 3N2Đ",
    destination: "Đà Nẵng",
    startDate: "20/06/2026",
    endDate: "22/06/2026",
    quantity: 4,
    totalPrice: 12000000,
    paidAmount: 6000000,
    paymentStatus: "deposited",
    requestStatus: "",
    note: "Gia đình có trẻ nhỏ, ưu tiên phòng gần nhau.",
  },
  {
    id: 2,
    bookingCode: "TV202606A02",
    userKey: "khach@example.com",
    customerName: "Nguyễn Văn A",
    phone: "0987654321",
    tourName: "Phú Quốc 3N2Đ - Nghỉ dưỡng biển",
    destination: "Phú Quốc",
    startDate: "25/06/2026",
    endDate: "27/06/2026",
    quantity: 2,
    totalPrice: 9000000,
    paidAmount: 9000000,
    paymentStatus: "paid",
    requestStatus: "",
    note: "Muốn phòng view biển nếu còn.",
  },
  {
    id: 3,
    bookingCode: "TV202606B01",
    userKey: "",
    customerName: "Trần Thị B",
    phone: "0901234567",
    tourName: "Sapa - Fansipan 3N2Đ",
    destination: "Sapa",
    startDate: "15/07/2026",
    endDate: "17/07/2026",
    quantity: 3,
    totalPrice: 7500000,
    paidAmount: 3750000,
    paymentStatus: "deposited",
    requestStatus: "",
    note: "Khách đặt khi chưa đăng nhập.",
  },
];

function Booked() {
  const [bookings, setBookings] = useState(bookedTours);
  const [selectedBooking, setSelectedBooking] = useState(null);

  const [lookupForm, setLookupForm] = useState({
    bookingCode: "",
    phone: "",
  });

  const [lookupError, setLookupError] = useState("");
  const [lookupResult, setLookupResult] = useState([]);

  const [editForm, setEditForm] = useState({
    quantity: "",
    startDate: "",
    note: "",
  });

  const [openEdit, setOpenEdit] = useState(false);
  const [editTarget, setEditTarget] = useState(null);

  const currentUser = getCurrentUser();

  const userBookings = currentUser
    ? bookings.filter((item) => item.userKey === currentUser.phoneOrEmail)
    : lookupResult;

  function getCurrentUser() {
    const savedUser = localStorage.getItem("currentUser");

    if (!savedUser) return null;

    try {
      return JSON.parse(savedUser);
    } catch {
      return null;
    }
  }

  function formatPrice(price) {
    return price.toLocaleString("vi-VN") + "đ";
  }

  function getPaymentStatus(status) {
    if (status === "paid") {
      return {
        text: "Đã thanh toán đủ",
        className: "status--paid",
      };
    }

    return {
      text: "Đã cọc 50%",
      className: "status--deposited",
    };
  }

  function getRequestStatus(status) {
    if (status === "pendingCancel") {
      return "Đang chờ admin xác nhận hủy";
    }

    if (status === "pendingEdit") {
      return "Đang chờ admin xác nhận chỉnh sửa";
    }

    return "";
  }

  function handleChangeLookup(e) {
    const { name, value } = e.target;

    setLookupForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setLookupError("");
  }

  function handleLookup(e) {
    e.preventDefault();

    const bookingCode = lookupForm.bookingCode.trim();
    const phone = lookupForm.phone.trim();

    if (!bookingCode || !phone) {
      setLookupError("Vui lòng nhập đầy đủ mã booking và số điện thoại.");
      setLookupResult([]);
      return;
    }

    const phoneRegex = /^(0|\+84)\d{9}$/;

    if (!phoneRegex.test(phone)) {
      setLookupError("Số điện thoại không hợp lệ.");
      setLookupResult([]);
      return;
    }

    const result = bookings.filter(
      (item) =>
        item.bookingCode.toLowerCase() === bookingCode.toLowerCase() &&
        item.phone === phone
    );

    if (result.length === 0) {
      setLookupError(
        "Không tìm thấy tour đã đặt. Vui lòng kiểm tra lại mã booking."
      );
      setLookupResult([]);
      return;
    }

    setLookupResult(result);
    setLookupError("");
  }

  function handleOpenEdit(booking) {
    setEditTarget(booking);
    setEditForm({
      quantity: booking.quantity,
      startDate: booking.startDate,
      note: booking.note,
    });
    setOpenEdit(true);
  }

  function handleChangeEdit(e) {
    const { name, value } = e.target;

    setEditForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleSendEditRequest(e) {
    e.preventDefault();

    if (!editTarget) return;

    const newQuantity = Number(editForm.quantity);

    if (!newQuantity || newQuantity <= 0) {
      alert("Số lượng khách phải lớn hơn 0.");
      return;
    }

    setBookings((prev) =>
      prev.map((item) =>
        item.id === editTarget.id
          ? {
              ...item,
              requestStatus: "pendingEdit",
              editRequest: {
                quantity: newQuantity,
                startDate: editForm.startDate,
                note: editForm.note,
              },
            }
          : item
      )
    );

    setLookupResult((prev) =>
      prev.map((item) =>
        item.id === editTarget.id
          ? {
              ...item,
              requestStatus: "pendingEdit",
              editRequest: {
                quantity: newQuantity,
                startDate: editForm.startDate,
                note: editForm.note,
              },
            }
          : item
      )
    );

    setOpenEdit(false);
    setEditTarget(null);
    alert("Yêu cầu chỉnh sửa đã được gửi. Vui lòng chờ admin xác nhận.");
  }

  function handleCancelRequest(bookingId) {
    const isConfirm = window.confirm(
      "Bạn chắc chắn muốn gửi yêu cầu hủy tour này? Yêu cầu hủy sẽ cần admin xác nhận."
    );

    if (!isConfirm) return;

    setBookings((prev) =>
      prev.map((item) =>
        item.id === bookingId
          ? {
              ...item,
              requestStatus: "pendingCancel",
            }
          : item
      )
    );

    setLookupResult((prev) =>
      prev.map((item) =>
        item.id === bookingId
          ? {
              ...item,
              requestStatus: "pendingCancel",
            }
          : item
      )
    );

    alert("Yêu cầu hủy tour đã được gửi. Vui lòng chờ admin xác nhận.");
  }

  return (
    <div className={cls("booked")}>
      <div className={cls("booked--container")}>
        <div className={cls("booked--head")}>
          <h2>Tour đã đặt</h2>

          <p>
            Theo dõi các tour đã đặt, tình trạng thanh toán và gửi yêu cầu chỉnh
            sửa hoặc hủy tour khi cần.
          </p>
        </div>

        {!currentUser && (
          <div className={cls("lookup")}>
            <h3>Tra cứu tour đã đặt</h3>

            <p>
              Vui lòng nhập mã booking mà admin đã gửi về số điện thoại đặt
              tour.
            </p>

            <form className={cls("lookup--form")} onSubmit={handleLookup}>
              <div className={cls("lookup--group")}>
                <label>Mã booking</label>

                <input
                  type="text"
                  name="bookingCode"
                  placeholder="Ví dụ: TV202606B01"
                  value={lookupForm.bookingCode}
                  onChange={handleChangeLookup}
                />
              </div>

              <div className={cls("lookup--group")}>
                <label>Số điện thoại</label>

                <input
                  type="text"
                  name="phone"
                  placeholder="Nhập số điện thoại đặt tour"
                  value={lookupForm.phone}
                  onChange={handleChangeLookup}
                />
              </div>

              <button type="submit">Tra cứu</button>
            </form>

            {lookupError && (
              <p className={cls("lookup--error")}>{lookupError}</p>
            )}
          </div>
        )}

        {currentUser && (
          <div className={cls("booked--welcome")}>
            <span>Xin chào,</span>
            <strong>{currentUser.fullName}</strong>
          </div>
        )}

        {userBookings.length > 0 ? (
          <div className={cls("booked--list")}>
            {userBookings.map((booking) => {
              const payment = getPaymentStatus(booking.paymentStatus);
              const requestText = getRequestStatus(booking.requestStatus);

              return (
                <div className={cls("booked--card")} key={booking.id}>
                  <div className={cls("booked--card-top")}>
                    <div>
                      <span className={cls("booked--code")}>
                        {booking.bookingCode}
                      </span>

                      <h3>{booking.tourName}</h3>

                      <p>
                        {booking.destination} | {booking.startDate} -{" "}
                        {booking.endDate}
                      </p>
                    </div>

                    <span className={cls("booked--status", payment.className)}>
                      {payment.text}
                    </span>
                  </div>

                  <div className={cls("booked--info")}>
                    <div>
                      <span>Khách hàng</span>
                      <strong>{booking.customerName}</strong>
                    </div>

                    <div>
                      <span>Số lượng</span>
                      <strong>{booking.quantity} khách</strong>
                    </div>

                    <div>
                      <span>Tổng tiền</span>
                      <strong>{formatPrice(booking.totalPrice)}</strong>
                    </div>

                    <div>
                      <span>Đã thanh toán</span>
                      <strong>{formatPrice(booking.paidAmount)}</strong>
                    </div>
                  </div>

                  {requestText && (
                    <p className={cls("booked--request-status")}>
                      {requestText}
                    </p>
                  )}

                  <div className={cls("booked--actions")}>
                    <button
                      type="button"
                      onClick={() => setSelectedBooking(booking)}
                    >
                      Xem chi tiết
                    </button>

                    <button
                      type="button"
                      onClick={() => handleOpenEdit(booking)}
                      disabled={booking.requestStatus}
                    >
                      Chỉnh sửa
                    </button>

                    <button
                      type="button"
                      className={cls("booked--cancel-btn")}
                      onClick={() => handleCancelRequest(booking.id)}
                      disabled={booking.requestStatus}
                    >
                      Hủy tour
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className={cls("booked--empty")}>
            {currentUser
              ? "Bạn chưa có tour nào đã đặt."
              : "Vui lòng tra cứu bằng mã booking để xem tour đã đặt."}
          </div>
        )}
      </div>

      {selectedBooking && (
        <div className={cls("modal")} onClick={() => setSelectedBooking(null)}>
          <div
            className={cls("modal--content")}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className={cls("modal--close")}
              type="button"
              onClick={() => setSelectedBooking(null)}
            >
              ×
            </button>

            <h2>Chi tiết tour</h2>

            <div className={cls("modal--info")}>
              <p>
                <span>Mã booking:</span>
                <strong>{selectedBooking.bookingCode}</strong>
              </p>

              <p>
                <span>Tên tour:</span>
                <strong>{selectedBooking.tourName}</strong>
              </p>

              <p>
                <span>Khách hàng:</span>
                <strong>{selectedBooking.customerName}</strong>
              </p>

              <p>
                <span>Số điện thoại:</span>
                <strong>{selectedBooking.phone}</strong>
              </p>

              <p>
                <span>Thời gian:</span>
                <strong>
                  {selectedBooking.startDate} - {selectedBooking.endDate}
                </strong>
              </p>

              <p>
                <span>Số lượng:</span>
                <strong>{selectedBooking.quantity} khách</strong>
              </p>

              <p>
                <span>Tổng tiền:</span>
                <strong>{formatPrice(selectedBooking.totalPrice)}</strong>
              </p>

              <p>
                <span>Đã thanh toán:</span>
                <strong>{formatPrice(selectedBooking.paidAmount)}</strong>
              </p>

              <p>
                <span>Ghi chú:</span>
                <strong>{selectedBooking.note}</strong>
              </p>
            </div>
          </div>
        </div>
      )}

      {openEdit && editTarget && (
        <div className={cls("modal")} onClick={() => setOpenEdit(false)}>
          <div
            className={cls("modal--content")}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className={cls("modal--close")}
              type="button"
              onClick={() => setOpenEdit(false)}
            >
              ×
            </button>

            <h2>Yêu cầu chỉnh sửa tour</h2>

            <form
              className={cls("edit--form")}
              onSubmit={handleSendEditRequest}
            >
              <div className={cls("edit--group")}>
                <label>Số lượng khách</label>

                <input
                  type="number"
                  name="quantity"
                  value={editForm.quantity}
                  onChange={handleChangeEdit}
                />
              </div>

              <div className={cls("edit--group")}>
                <label>Ngày khởi hành mong muốn</label>

                <input
                  type="text"
                  name="startDate"
                  value={editForm.startDate}
                  onChange={handleChangeEdit}
                />
              </div>

              <div className={cls("edit--group")}>
                <label>Ghi chú chỉnh sửa</label>

                <textarea
                  name="note"
                  rows="4"
                  value={editForm.note}
                  onChange={handleChangeEdit}
                ></textarea>
              </div>

              <button type="submit">Gửi yêu cầu chỉnh sửa</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Booked;
