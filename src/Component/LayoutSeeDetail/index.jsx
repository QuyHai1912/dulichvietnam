import classNames from "classnames/bind";
import style from "./LayoutSeeDetail.module.scss";

const cls = classNames.bind(style);

function LayoutSeeDetail({ title, open, onClose, children }) {
  if (!open) return null;

  return (
    <div className="overlay" onClick={onClose}>
      <div className="wrapper--detail" onClick={(e) => e.stopPropagation()}>
        <h2 className="detail--heading">{title}</h2>
        {children}
      </div>
    </div>
  );
}

export default LayoutSeeDetail;
