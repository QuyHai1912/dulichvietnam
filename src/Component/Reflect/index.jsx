import classNames from "classnames/bind";
import style from "./Reflect.module.scss";
import FormReflect from "./FormReflect";

const cls = classNames.bind(style);

function Reflect() {
  return (
    <>
      <div className={cls("reflect")}></div>
      <FormReflect />
    </>
  );
}

export default Reflect;
