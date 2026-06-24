import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import '../css/login.css';

function Photos() {
  const [photos, setPhotos] = useState([]);
  let { idalbum } = useParams();
  

  useEffect(() => {
    console.log("photos")
    fetch(`https://jsonplaceholder.typicode.com/photos?albumId=${idalbum}`)
      .then((response) => response.json())
      .then((data) => {
        setPhotos(data);
        //localStorage.setItem("photos", JSON.stringify(data));
      })
      .catch((error) => {
        console.error("Error fetching photos:", error);
      });
  }, [idalbum]);

  return (
    <div>
      <div className='login-container'>
        {photos.map((photo) => (
          <ul>
            <li>
              <img src={photo.thumbnailUrl} alt={photo.title} />
              <p style={{fontSize:"10px", display:"flex"}}>{photo.title}</p>
            </li>
          </ul>
        ))}
      </div>
    </div>
  );
}

export default Photos;