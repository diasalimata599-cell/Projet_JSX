import profil from './images/profil.png';
import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css'; // pour react-bootstrap
import { Card } from 'react-bootstrap';

import Name from './Name';
import Price from './Price';
import Description from './Description';
import ImageComponent from './Image';

const App = () => {
  const prenom = "Fatima"; // Vous pouvez changer votre prénom

  return (
    <div className="container mt-5">
      <Card style={{ width: '18rem' }}>
        <ImageComponent />
        <Card.Body>
          <Card.Title><Name /></Card.Title>
          <Card.Text>
            <Price /> <br />
            <Description />
          </Card.Text>
        </Card.Body>
      </Card>

      <div className="mt-3">
        {prenom ? (
          <>
            <p>Bonjour, {prenom} !</p>
            <img src={profil} alt="Mon profil" width='300'/>
          </>
        ) : (
          <p>Bonjour, là !</p>
        )}
      </div>
    </div>
  );
};

export default App;
