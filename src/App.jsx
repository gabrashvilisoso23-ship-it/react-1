import "./App.css";
import img from "../public/img.png";
import foto from "../public/tt.svg";
import clock from "../public/clock.svg";
import oval from "../public/oval.svg";
function App() {
  return (
    <>
      <div className="main_conteiner">
        <div className="foto_1">
          <img src={img} alt="foto" />
        </div>
        <div className="qee">
          <p>Equilibrium #3429</p>
        </div>
        <div className="p_text">
          <p>
            Our Equilibrium collection promotes <br />
            balance and calm.
          </p>
        </div>

        <div className="flexx_mama">
          <div className="flexxxxxxx">
            <img src={foto} alt="foto" />
            <p className="num_000">0.041 ETH</p>
          </div>

          <div className="flfksaian">
            <img src={clock} alt="clock" />
            <p className="dayes">3 days left</p>
          </div>
        </div>

        <div className="long"></div>

        <div className="flex_deda">
          <img
            src={oval}
            alt="oval
          "
          />

          <p className="crea">
            Creation of <span className="dsjonvwonc">Jules Wyvern</span>
          </p>
        </div>
      </div>
    </>
  );
}

export default App;
