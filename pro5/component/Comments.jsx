import React, { useState, useEffect } from "react";
function Comments(props){
    const [comments, setComments] = useState([]);
    let {idpost} =props;
    useEffect(()=>{
    fetch("https://jsonplaceholder.typicode.com/comments")
      .then((response) => response.json())
      .then((data) => {
        data = data.filter((a) => (a.postId === Number(idpost)));
        setComments(data);

      })
      .catch((error) => {
        console.error("Error fetching albums:", error);
      });
  }, [idpost]);


   return(
    <div className="comments-container">
        {
            comments.map((com)=>(
               <ul>
                    <li>
                        <h1>{com.name}</h1>
                        <h1>mail: {com.email}</h1>
                        <h1>{com.body}</h1>

                    </li>
                </ul>
            ))

        }
    </div>
   )
}
export default Comments;