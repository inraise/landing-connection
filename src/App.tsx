import Footer from "./components/footer/Footer";
import Header from "./components/header/Header";
import Main from "./components/main/Main";

function App() {
  return (
    <>
      <div className="m-6.25 tablet:m-15 desctop:mx-38.75">
        <Header />
        <Main />
      </div>
      <Footer />
    </>
  );
}

export default App;
