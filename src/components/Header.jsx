const Header = ({score,bestScore}) => {
  return (
    <div className="header">
        <h1>Pokemon Memory Game</h1>
        <h2>Get Points by clicking on card but not more than once</h2>
          <div className="scores">
       <h2>Current Score:{score}</h2>
       <h2>Best Score:{bestScore}</h2>
      </div>
    </div>
  )
}

export default Header;