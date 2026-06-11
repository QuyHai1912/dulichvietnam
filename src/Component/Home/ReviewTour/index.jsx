import { useMemo, useState } from "react";
import style from "./ReviewTour.module.scss";
import Icons from "../../Icons";
import classNames from "classnames/bind";
import { tourGallery } from "../../../Data/tourGallery";
import LayoutSeeDetail from "../../LayoutSeeDetail";

const cls = classNames.bind(style);

function ReviewTour() {
  const currentMonth = new Date().getMonth() + 1;
  const classTour = "reviewTour--wrapper-image";
  const [openListImage, setOpenListImage] = useState(false);
  const [selectedTour, setSelectedTour] = useState("");
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const filteredTours = useMemo(() => {
    return tourGallery
      .filter(
        (tour) =>
          tour.times.includes("Tất cả") || tour.times.includes(currentMonth)
      )
      .slice(0, 6);
  }, [currentMonth]);

  const selected = tourGallery.find((item) => item.id == selectedTour);

  const currentImage = selected?.images[currentImageIndex];

  function handlePrevImage() {
    if (!selected) return;

    setCurrentImageIndex((prev) =>
      prev === 0 ? selected.images.length - 1 : prev - 1
    );
    console.log(currentImageIndex);
  }

  function handleNextIndex() {
    if (!selected) return;

    setCurrentImageIndex((prev) =>
      prev === selected.images.length - 1 ? 0 : prev + 1
    );
  }

  return (
    <section className={cls("reviewTour")}>
      <div className={cls("reviewTour--content")}>
        <h2 className={cls("reviewTour--head")}>Hình ảnh các tour</h2>
        <p className={cls("reviewTour--title")}>
          Cùng nhau chiêm ngưỡng qua những hình ảnh đẹp nhất của mọi miền tổ
          quốc Việt Nam.
        </p>
        <div className={cls("reviewTour--list-images")}>
          {filteredTours.map((tour, index) => {
            return (
              <div
                key={index}
                className={`${cls("reviewTour--wrapper-image")} ${
                  classTour + index
                }`}
                onClick={() => {
                  setOpenListImage(true);
                  setSelectedTour(tour.id);
                  setCurrentImageIndex(0);
                }}
              >
                <div className={cls("reviewTour--list-bg")}></div>
                <img
                  src={tour.thumbnail}
                  alt={tour.name}
                  className={cls("reviewTour--image")}
                />
                <p className={cls("reviewTour--image-name")}>{tour.name}</p>
              </div>
            );
          })}
        </div>
      </div>

      {currentImage && (
        <LayoutSeeDetail
          open={openListImage}
          onClose={() => setOpenListImage(false)}
          title={currentImage.title}
        >
          <div className={cls("renderImage--content")}>
            <img
              className={cls("renderImage--content-img")}
              src={currentImage.url}
            />
            <button
              className={`${cls("renderImage--btn-left")} btn--page`}
              type="button"
              onClick={() => handlePrevImage()}
            >
              <Icons name="btnLeft" />
            </button>
            <button
              className={`${cls("renderImage--btn-right")} btn--page`}
              type="button"
              onClick={() => handleNextIndex()}
            >
              <Icons name="btnRight" />
            </button>
          </div>
        </LayoutSeeDetail>
      )}
    </section>
  );
}
export default ReviewTour;
