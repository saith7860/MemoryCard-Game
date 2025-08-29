import { useState, useEffect } from "react";
import axios, { all } from "axios";
import "../styles/card.css";
const Card = ({ score, setScore, bestScore, setBestScore }) => {
  const [PokeName, setPokeName] = useState([]);
  const [PokeImage, setPokeImage] = useState([]);
  const [pokeIds, setPokeIds] = useState([]);
  const [formID, setFormID] = useState({});
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Arrya for stroring images,names,ids of pokes
        const allImages = [];
        const allNames = [];
        const allIds = [];
        //  loop for generating 12 random pokes
        for (let i = 1; i <= 12; i++) {
          const randomNumber = Math.floor(Math.random() * 11) + 1;
          // get route for accessing poke image, id and name
          const result = await axios.get(
            `https://pokeapi.co/api/v2/pokemon/${randomNumber}/`
          );
          allIds.push(result.data.id);
          allImages.push(result.data.sprites.back_default);
          allNames.push(result.data.name);
        }
        // state setter  functions
        setPokeIds(allIds);
        setPokeImage(allImages);
        setPokeName(allNames);
        // console.log(allIds);
      } catch (err) {
        console.log(err);
      }
    };
    fetchData();
    return () => {
      clearInterval(fetchData); // Clear the interval when component unmounts or dependencies change
    };
  }, [score]);
  // Form click handleer function
  const handleClick = async (formId) => {
    console.log(formId);
    setFormID((prevStatus) => ({
      ...prevStatus,
      [formId]: true,
    }));
    console.log(formID);
    if (formID[formId]) {
      console.log(`${formId} already exists`);
      if (score > bestScore) {
        setBestScore(score);
      }
      setScore(0);
      setFormID({});
    } else {
      setScore((prev) => prev + 1);
      console.log(`${formId} dont exists`);
    }
  };

  return (
    <div className="card-grid">
      {PokeName &&
        PokeImage &&
        pokeIds &&
        PokeName.map((poke, pokeIds) => {
          return (
            <>
              <form
                onClick={(e) => {
                  handleClick(poke);
                }}
                id={poke}
              >
                <div className="card" key={poke}>
                  <img className="pokeImg" src={PokeImage[pokeIds]} alt="" />
                  <h1 className="pokeName">{poke}</h1>
                </div>
              </form>
            </>
          );
        })}
    </div>
  );
};

export default Card;
