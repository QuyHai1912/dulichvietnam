import classNames from "classnames/bind";
import style from "./Vision.module.scss";
import imgs from "../../../assets/image";

const cls = classNames.bind(style);

function Vision() {
  return (
    <div className={cls("vision")}>
      <div className={cls("vision--content")}>
        <h2>TẦM NHÌN - SỨ MỆNH</h2>
        <div className={cls("vision--content-wrapper")}>
          <div className={cls("vision--content-left")}>
            <p>
              <b style={{ color: "#005792" }}>TransViet</b> luôn tập trung vào
              mục tiêu trở thành người bạn đồng hành tin cậy của mọi khách hàng.
              Chúng tôi thấu hiểu rằng, mỗi hành trình đều là một câu chuyện
              riêng, và chúng tôi tạo ra những trải nghiệm không gì sánh bằng để
              mang đến những kỷ niệm vô giá cho du khách.
            </p>
          </div>
          <div className={cls("vision--content-right")}>
            <p>
              Tại <b style={{ color: "#005792" }}>TransViet</b>, chúng tôi quyết
              tâm xây dựng các hành trình ý nghĩa và hấp dẫn. Thông qua sự am
              hiểu sâu sắc về văn hóa địa phương, chúng tôi giúp khách hàng tận
              hưởng những khoảnh khắc chân thành và đáng nhớ nhất trên mọi nẻo
              đường, mang đến sự an tâm và tin tưởng cho khách hàng khi đặt chân
              đến những chân trời mới.
            </p>
            <img className={cls("vision--item-img")} src={imgs.visionLine} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Vision;
