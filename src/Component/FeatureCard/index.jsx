import classNames from "classnames/bind";
import style from "./FeatureCard.module.scss";

const cls = classNames.bind(style);
function FeatureCard({ icon, head, title }) {
  return (
    <div className={cls("featureCard--content")}>
      <div className={cls("featureCard--content-icon")}>{icon}</div>
      <h3 className={cls("featureCard--content-head")}>{head}</h3>
      <p className={cls("featureCard--content-title")}>{title}</p>
    </div>
  );
}

export default FeatureCard;
