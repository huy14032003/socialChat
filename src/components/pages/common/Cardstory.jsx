import React from "react";
import "../../../assets/css/card-story.css";

const Cardstory = ({ isAdd = false, name = "Trần Quang Huy", image }) => {
  return (
  <div className="card card_story">
  {isAdd ? (
    <div className="story-add">
      <div className="add-icon">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="28"
          height="28"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
          fill="none"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
        </svg>
      </div>
      <span>Tạo tin</span>
    </div>
  ) : (
    <>
      <div
        className="story-bg"
        style={{ backgroundImage: `url(${image || "https://picsum.photos/200"})` }}
      />
      <div className="user d-flex justify-content-center align-items-center flex-column">
        <div className="avatar">
          <img src="https://i.pravatar.cc/60" alt="avatar" />
        </div>
        <div className="name">{name}</div>
      </div>
    </>
  )}
</div>

  );
};

export default Cardstory;
