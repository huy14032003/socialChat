import Card from "./common/Card";
import Cardstory from "./common/Cardstory";
import Chatbubble from "./common/Chatbubble";
const Home = () => {
  return (
    <div className="d-flex gap-2 justify-content-center">
      <div class="card">
        <div class="card-body">
          <ul className="list-unstyled">
            <li>anh a gui loi moi ket ban </li>
            <li>anh a gui loi moi ket ban </li>
            <li>anh a gui loi moi ket ban </li>
            <li>anh a gui loi moi ket ban </li>
            <li>anh a gui loi moi ket ban </li>
            <li>anh a gui loi moi ket ban </li>
          </ul>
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
        <div className="story d-flex justify-content-between align-items-center gap-3 mb-3">
          <Cardstory />
          <Cardstory />
          <Cardstory />
          <Cardstory />
          <Cardstory />
        </div>
        <Card />
        <Card />
        <Card />
        <div className="position-fixed " style={{ bottom: '2rem', right: "2rem" }}>
          <Chatbubble />
        </div>
      </div>

    </div>
  );
};
export default Home;
