import Header from "../components/Header";
import Hero from "../sections/Hero";
import Achievements from "../sections/Info";
import Advantages from "../sections/Advantages";
import Coaches from "../sections/Coaches";
import Packages from "../sections/Packages";
import Forms from "../sections/Forms";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <>
      <Header/>
      <main>
        <Hero/>
        <Achievements/>
        <Advantages/>
        <Coaches/>
        <Packages/>
        <Forms/>
      </main>
      <Footer/>
    </>
  );
};

export default Home;