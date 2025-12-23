import React, { Component } from "react";
import "./App.css";
import AwaImages from "./images/Awa.png"

class App extends Component {
  constructor(props) {
    super(props);

    // ✅ 3) State: Person + show + elapsedTime
    this.state = {
      person: {
        fullName: "Awa Ndiaye",
        bio: "Passionnée par le digital et la création de contenu. J’aime apprendre et partager.",
        imgSrc: AwaImages,
        profession: "Développeuse Web",
      },
      show: false,
      elapsedTime: 0, // temps écoulé depuis le montage (en secondes)
    };

    this.intervalId = null; // pour stocker l'ID du setInterval
  }

  // ✅ 5) Lifecycle: démarrer le timer après montage
  componentDidMount() {
    this.intervalId = setInterval(() => {
      this.setState((prevState) => ({
        elapsedTime: prevState.elapsedTime + 1,
      }));
    }, 1000);
  }

  // ✅ 5) Lifecycle: arrêter le timer avant démontage
  componentWillUnmount() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  // ✅ 4) Bouton toggle show
  toggleShow = () => {
    this.setState((prevState) => ({
      show: !prevState.show,
    }));
  };

  render() {
    const { person, show, elapsedTime } = this.state;

    return (
      <div className="App" style={{ padding: "30px", fontFamily: "Arial" }}>
        <h1> Gestion de l’état dans un composant de classe</h1>

        {/* ✅ 4) Bouton toggle */}
        <button
          onClick={this.toggleShow}
          style={{
            padding: "10px 16px",
            cursor: "pointer",
            marginBottom: "20px",
          }}
        >
          {show ? "Masquer le profil" : "Afficher le profil"}
        </button>

        {/* ✅ 5) Temps écoulé */}
        <p>
          Temps écoulé depuis le montage : <b>{elapsedTime}</b> seconde(s)
        </p>

        {/* ✅ 4) Affichage conditionnel */}
        {show && (
          <div
            style={{
              marginTop: "20px",
              border: "1px solid #ddd",
              padding: "20px",
              borderRadius: "12px",
              maxWidth: "400px",
            }}
          >
            <img
              src={person.imgSrc}
              alt={person.fullName}
              style={{ width: "200px", borderRadius: "12px" }}
            />
            <h2>{person.fullName}</h2>
            <p>
              <b>Profession :</b> {person.profession}
            </p>
            <p>
              <b>Bio :</b> {person.bio}
            </p>
          </div>
        )}
      </div>
    );
  }
}

export default App;
