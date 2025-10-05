import Slider from "react-slick";
import Cardstory from "../common/Cardstory";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function StoryCarousel() {
  const settings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 5,
    swipeToSlide: true, // <-- cho phép vuốt tới bất kỳ slide nào, không cố định cụm
    touchMove: true,
    arrows: false,
    responsive: [
      { breakpoint: 992, settings: { slidesToShow: 4 } },
      { breakpoint: 768, settings: { slidesToShow: 3 } },
      { breakpoint: 576, settings: { slidesToShow: 2 } },
    ],
  };

  const stories = [
    { id: 1, name: "Tạo tin", isAdd: true },
    { id: 2, name: "Huy Trần", image: "https://picsum.photos/200/300" },
    { id: 3, name: "Minh Anh", image: "https://picsum.photos/200/301" },
    { id: 4, name: "Thảo My", image: "https://picsum.photos/200/302" },
    { id: 5, name: "Hoàng Nam", image: "https://picsum.photos/200/303" },
    { id: 6, name: "Hoàng Nam", image: "https://picsum.photos/200/304" },
    { id: 6, name: "Hoàng Nam", image: "https://picsum.photos/200/305" },
    { id: 6, name: "Hoàng Nam", image: "https://picsum.photos/200/306" },
    { id: 6, name: "Hoàng Nam", image: "https://picsum.photos/200/307" },
  ];

  return (
    <div className="story-carousel">
      <Slider {...settings}>
        {stories.map((s) => (
          <Cardstory key={s.id} name={s.name} image={s.image} isAdd={s.isAdd} />
        ))}
      </Slider>
    </div>
  );
}
