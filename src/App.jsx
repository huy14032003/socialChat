import Header from "./components/layout/Header";
import Sidebar from "./components/layout/Sidebar";
import Home from "./components/pages/Home";
function App() {
  return (
    <div className="">
      <Sidebar />
      <Header />
      <div className="app_main mx-2"><Home/></div>
    </div>
  );
}

export default App;
