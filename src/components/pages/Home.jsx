import CardInfo from "./Cardinfo/CardInfo";
import Alertfrient from "./common/Alertfriend";
import Card from "./common/Card";
import Cardstory from "./common/Cardstory";
import Chatbubble from "./common/Chatbubble";
import StoryCarousel from "./story/StoryCarousel";
const Home = () => {
  return (
    <div className="d-flex gap-3 justify-content-center">
      <div className="card overflow-hidden overflow-y-hidden h-100">
        <div className="card-body">
          <div className="card-title d-flex justify-content-between align-items-center">
            <span className="fw-bold">Friend Request</span>
            <span className="text-primary fw-bold">See all</span>
          </div>
          <div className="d-flex flex-column gap-3">
            <Alertfrient />
            <Alertfrient />
            <Alertfrient />
            <Alertfrient />
          </div>
        </div>
      </div>
      <div className="d-flex justify-content-center flex-column align-items-center">
        <div className="card card_header mb-3 w-100">
          <div className="card-body">
            <div className="upStatus d-flex justify-content-center align-items-center gap-2">
              <button className="btn bg-white rounded-5 p-1 border border-dark ">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24">
                  <g
                    fill="none"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="1.5">
                    <path d="M17 8.5a5 5 0 1 0-10 0a5 5 0 0 0 10 0" />
                    <path d="M19 20.5a7 7 0 1 0-14 0" />
                  </g>
                </svg>
              </button>
              <input type="text" className="form-control rounded-5" name="" id="" placeholder="Hôm nay bạn thế nào ?" />
            </div>
          </div>
        </div>
        <div className="story mb-3" style={{ maxWidth: "600px" }}>
          <StoryCarousel />
        </div>

        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
      </div>
      <div className=" d-flex justify-content-end">
        <CardInfo />
      </div>
      <div className="position-fixed " style={{ bottom: "2rem", right: "2rem" }}>
        <Chatbubble />
      </div>
    </div>
  );
};
export default Home;
