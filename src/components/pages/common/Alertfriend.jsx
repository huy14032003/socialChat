import React from "react";
import "../../../assets/css/Cardalert.css";

const AddFriend = ({ name = "Trần Quang Huy", time = "4 phút trước", onAccept, onDelete }) => {
  return (
    <div className="add-friend-card shadow-sm">
      <div className="d-flex justify-content-start align-items-center gap-2">
        <div className="d-flex align-items-center gap-3">
          <div className="avatar-container">
            <img src="https://i.pravatar.cc/100" alt="avatar" className="avatar-img" />
          </div>
        </div>
        <div className="action d-flex flex-column justify-content-start align-items-start gap-1 ">
          <div className="d-flex flex-column justify-content-start ps-2">
            <span className="name fw-bold">{name}</span>
            <span className="time">{time}</span>
          </div>
          <div className="action d-flex gap-2">
            <button className="btn btn-outline-danger btn-sm rounded-5 px-3" onClick={onDelete}>
              <i className="bi bi-x-lg"></i> Delete
            </button>
            <button className="btn btn-success btn-sm rounded-5 px-3" onClick={onAccept}>
              <i className="bi bi-check2"></i> Accept
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddFriend;
