import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
// import { Search } from "lucide-react";
import "./CardInfo.css"; // chỉ vài dòng nhỏ (ở dưới)

const contacts = [
//   {
//     name: "Meta AI",
//     avatar: "https://upload.wikimedia.org/wikipedia/commons/0/05/Facebook_Logo_%282019%29.png",
//     verified: true,
//   },
  { name: "Thu Hiền", avatar: "https://i.pravatar.cc/40?img=1" },
  { name: "Lê Thu Hà", avatar: "https://i.pravatar.cc/40?img=2" },
  { name: "Quỳnh Nga", avatar: "https://i.pravatar.cc/40?img=3" },
  { name: "Đào Thị Thùy Linh", avatar: "https://i.pravatar.cc/40?img=4" },
  { name: "Hồ Thị Trúc", avatar: "" },
  { name: "Nhật Nguyễn", avatar: "https://i.pravatar.cc/40?img=5" },
  { name: "Han Anh", avatar: "https://i.pravatar.cc/40?img=6" },
  { name: "Lê Thị Hồng Ngát", avatar: "" },
  { name: "Trần Thị Thu Hà", avatar: "" },
  { name: "Phạm Quý", avatar: "https://i.pravatar.cc/40?img=7" },
];

const CardInfo = () => {
  return (
    <div className="card p-3 d-flex flex-column overflow-auto" style={{ width: "18rem", maxHeight:"40rem"}}>
      {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h6 className="mb-0 fw-semibold">Người liên hệ</h6>
          {/* <Search size={18} className="text-secondary cursor-pointer" /> */}
        </div>

        {/* List */}
        <div className="flex-grow-1 overflow-auto ">
          {contacts.map((c, i) => (
            <div key={i} className="d-flex align-items-center gap-2 p-2 rounded hover-bg" role="button">
              {c.avatar ? (
                <img src={c.avatar} alt={c.name} className="rounded-circle" width="36" height="36" />
              ) : (
                <div className="bg-secondary rounded-circle" style={{ width: 36, height: 36 }}></div>
              )}
              <span className="flex-grow-1">{c.name}</span>
              {c.verified && <span className="text-primary">✔</span>}
            </div>
          ))}
        </div>
    </div>
  );
};

export default CardInfo;
