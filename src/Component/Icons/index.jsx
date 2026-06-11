import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import icons from "../../assets/icon";

function Icons({ name, className = "", ...props }) {
  const selectedIcon = icons[name];

  if (!selectedIcon) {
    return null;
  }

  return (
    <FontAwesomeIcon icon={selectedIcon} className={className} {...props} />
  );
}

export default Icons;
