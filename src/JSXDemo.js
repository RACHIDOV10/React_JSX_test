import React from "react"

function JSXDemo(){
    const elementJSX = <h1 className="titre">Bonjour</h1>

    const elementJS = React.createElement(
        'h1',
    { className: 'titre' },
    'Bonjour JavaScript pur'
    );

    return (
    <div>
      <div>
      {elementJSX}
      <label htmlFor="champ">Entrez votre nom :</label>
      <input id="champ" />
    </div>
    </div>
  );


}
export default JSXDemo;
