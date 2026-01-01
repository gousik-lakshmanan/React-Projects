

export const Header = () => {
  let customCSS = "code";
  const isLoggedIn = true;
  const greetings = isLoggedIn ? <h1>Welcome</h1> : <h1>Please login</h1>;

  const cars = ["BMW", "Audi", "Mercedes"];
  return (
    <div>
      <h1 className="bannerText">Header</h1>
      <p className="slogan">lEARN more</p>
      <p className={customCSS} style={{fontSize:"20px", fontStyle:"italic"}}>25 + 30 = {25 + 30}</p>
      {greetings}
      {isLoggedIn ? <h1>Welcome</h1> : <h1>Please login</h1>}

      <ul>
        {cars.map((car, index) => {
          return <li key={index}>{car}</li>
        })}
      </ul>
    </div>

    
  )
}
