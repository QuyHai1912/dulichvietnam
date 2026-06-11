import classNames from "classnames/bind";
import style from "./OurStrength.module.scss";
import FeatureCard from "../../FeatureCard";
import { featureCard } from "../../../Data/featureCard";
import Icons from "../../Icons";

const cls = classNames.bind(style);

function OurStrength() {
  return (
    <div className={cls("ourStrength")}>
      <div className={cls("ourStrength--content")}>
        <h3 className={cls("ourStrength--content-head")}>TOP 10</h3>
        <h3 className={cls("ourStrength--content-head")}>
          DOANH NGHIỆP LỮ HÀNH HÀNG ĐẦU VIỆT NAM
        </h3>
        <div className={cls("ourStrength--content-list")}>
          {featureCard.map((item, index) => (
            <FeatureCard
              key={index}
              icon={
                <Icons
                  className={cls("ourStrength--item-icon")}
                  name={item.icon}
                />
              }
              head={item.head}
              title={item.title}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default OurStrength;
