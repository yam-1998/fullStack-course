import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import '../css/login.css';

function Album() {
  const [albums, setAlbums] = useState([]);
  let {iduser}= useParams();

  useEffect(() => {

    fetch("https://jsonplaceholder.typicode.com/albums")
      .then((response) => response.json())
      .then((data) => {
        data = data.filter((a) => (a.userId === Number(iduser)));
        setAlbums(data);
        //localStorage.setItem("albums", JSON.stringify(data));
      })
      .catch((error) => {
        console.error("Error fetching albums:", error);
      });
  }, [iduser]);

  return (
    <div>
      <div className='login-container'>
        {albums.map((album) => (
          <ul>
            <li style ={{display:"flex"}}>
            <Link
            key={album.id}
            to={`${album.id}/photos`}
            className="album-link">
            <div className="album">
              <h1 className="album-id">{`Album Id: ${album.id}`} {album.title}</h1>
            </div>
          </Link>

            </li>
             

          </ul>
         
        ))}
      </div>
    </div>
  );
}

export default Album;
