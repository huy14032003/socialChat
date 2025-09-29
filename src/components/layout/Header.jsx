const Header = () => {
  return (
    <>
      <div className="app_nav fixed-top z-1  ">
          <div className="app_nav-content  row px-3 py-2 h-100">
            <div class="col-md-6 col-3 d-flex justify-content-start align-items-center">
             
              <div className="title_page">
                <div>
                  <h5 className="mb-0">This is page</h5>
                  <p className="mb-0">
                    Home{" > "}Pages{" > "}Page
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-9 d-flex justify-content-end gap-3 ">
              <div className=" search d-none d-md-flex justify-content-center align-items-center w-50">
                <input
                  className="form-control rounded-4 "
                  type="search"
                  name=""
                  id=""
                  placeholder="Search"
                  style={{ height: "35px", padding: "auto" }}
                />
              </div>

              <div className="drakMode d-flex justify-content-center align-items-center ">
                <i className=" btn  bg-white p-1 shadow-sm rounded-4 d-flex justify-content-center align-items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.5"><path d="M17 12a5 5 0 1 1-10 0a5 5 0 0 1 10 0Z"/><path stroke-linecap="round" d="M12 2c-.377.333-.905 1.2 0 2m0 16c.377.333.906 1.2 0 2m7.5-17.497c-.532-.033-1.575.22-1.496 1.495M5.496 17.5c.033.532-.22 1.575-1.496 1.496M5.003 4.5c-.033.532.22 1.576 1.497 1.497M18 17.503c.532-.032 1.575.208 1.496 1.414M22 12c-.333-.377-1.2-.905-2 0m-16-.5c-.333.377-1.2.906-2 0"/></g></svg>
                </i>
              </div>
              <div className="drakMode d-flex justify-content-center align-items-center ">
                <i className=" btn  bg-white p-1 shadow-sm rounded-4 d-flex justify-content-center align-items-center">
                 <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path stroke-linecap="round" stroke-linejoin="round" d="M7 8.38h4.5m5.5 0h-2.5m-3 0h3m-3 0V7m3 1.38c-.527 1.886-1.632 3.669-2.893 5.236M8.393 17c1.019-.937 2.17-2.087 3.214-3.384m0 0c-.643-.754-1.543-1.973-1.8-2.525m1.8 2.525l1.929 2.005"/></g></svg>
                </i>
              </div>
              <div className="drakMode d-flex justify-content-center align-items-center ">
                <i className=" btn  bg-white p-1 shadow-sm rounded-4 d-flex justify-content-center align-items-center">
                 <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><path d="M21.5 11.996a9.5 9.5 0 0 1-9.5 9.5a9.46 9.46 0 0 1-4.567-1.168c-.553-.304-1.205-.41-1.803-.21L3 20.993l.877-2.631c.2-.599.093-1.25-.21-1.803A9.46 9.46 0 0 1 2.5 11.996a9.5 9.5 0 0 1 9.5-9.5"/><path d="M18 9.496a3.5 3.5 0 1 0 0-7a3.5 3.5 0 0 0 0 7"/></g></svg>
                </i>
              </div>
              
              <div className="user_info d-flex justify-content-center align-items-center  ">
                <div className="avatar d-flex justify-content-center align-items-center gap-2">
                  <i className=" btn  border-0 shadow-sm bg-light p-1 rounded-5 d-flex justify-content-center align-items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.5"><path d="M22 12c0 5.523-4.477 10-10 10S2 17.523 2 12S6.477 2 12 2s10 4.477 10 10Z"/><path d="M14.75 9.5a2.75 2.75 0 1 1-5.5 0a2.75 2.75 0 0 1 5.5 0Z"/><path stroke-linecap="round" stroke-linejoin="round" d="m5.5 19l.56-.98a5 5 0 0 1 4.342-2.52h3.196a5 5 0 0 1 4.341 2.52l.56.98"/></g></svg>
                  </i>
                
                </div>
              </div>
            </div>
          </div>
        </div>
    </>
  );
};
export default Header;
