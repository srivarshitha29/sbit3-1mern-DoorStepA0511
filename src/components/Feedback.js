import React from 'react'
import feedback from './feedback.json'
//javascripvariables codes functions etc

const Feedback = () => {
 //javascripvariables codes functions etc 
  return (
    <div>
      <h2>Feedback</h2>
            <ul>
        {feedback.map((feed) => (
          <li key={feed.feedback_id} style={{ marginBottom: "15px" ,border:"1px solid black",padding:"10px",borderRadius:"10px",listStyleType:"none"}}>
            <h3>Product ID: {feed.product_id}</h3>
            <p><strong>Rating:</strong> {feed.rating}</p>
            <p><strong>Comment:</strong> {feed.comment}</p>
            <p><strong>Date Submitted:</strong> {feed.date_submitted}</p>
            <p><strong>Recommended:</strong> {feed.recommended ? "Yes" : "No"}</p>
          </li>
        ))}
      </ul>
    </div> 
  )
}

export default Feedback
