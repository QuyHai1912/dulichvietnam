import classNames from "classnames/bind";
import style from "./AirLine.module.scss";
import imgs from "../../../assets/image";
import { airLines } from "../../../assets/image";

const cls = classNames.bind(style);

function AirLine() {
  return (
    <div className={cls("airLine")}>
      <div className={cls("airLine--content")}>
        <h2>TỔNG ĐẠI LÝ CÁC HÃNG HÀNG KHÔNG</h2>
        <ul>
          {airLines.map((item, index) => (
            <li key={index}>
              <img src={item} alt="anh" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default AirLine;
