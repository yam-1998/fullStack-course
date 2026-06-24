import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Comments from './Comments';
import '../css/login.css';

function Posts(){
  const [data, setData] = useState([]);
  const [highlighted, setHighlighted] = useState(null);
  const [myComments, setMyComments] = useState(null);
  let {iduser}= useParams();//from the URL

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts')
        const jsonResponse = await response.json();
        let myData = jsonResponse.filter((post)=>{return post.userId===Number(iduser)})
        setData(myData);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);

  function handleBold(itemId){
    if(itemId === highlighted){
      setHighlighted(null);
    }
    else{
      setHighlighted(itemId);

    }
    
  }

  function handleCom(itemId){
    if(itemId=== myComments){
      setMyComments(null);
    }
    else{
      setMyComments(itemId);

    }
   

  }
  return (
    <div className='login-container'>
      <h1>API Data</h1>
      {data?.map((item) => (
        <div style={{fontWeight: highlighted === item.id ? 'bold' : 'normal'}} key={item.id}>
          <h3>{item.title}</h3>
          <p>{item.body}</p>
          <button onClick={()=>handleBold(item.id)}>bold</button>
          <button onClick={()=>handleCom(item.id)}>comments</button>{item.id === myComments&&<Comments idpost={item.id}/>}
        </div>
      ))}
    </div>
  );
};

export default Posts;