import React from "react";
import "./CreateDropDown.css";

function CreateDropDown({id, heading,l1, l2, l3, l4,l5, l6}) {
  return (
    <div className="container mt-3" >
     
        <div
          className=" drop d-flex align-items-center"
          data-bs-toggle="collapse"
          href={`#${id}`}
          
          aria-expanded="false"
        >
        <i className="fa-solid fa-circle-plus" style={{color:'blue'}}></i>
          <p className="mb-0">{heading}</p>

        </div>
      
      <div className="collapse" id={id} >
        <div className="card card-body">
          <ul>
            <li>
              <a href="#">{l1}</a>
            </li>
            <li>
              <a href="#">{l2}</a>
            </li>
            <li>
              <a href="#">{l3}</a>
            </li>
            <li>
              <a href="#">{l4}</a>
            </li>
            {
              l5 && <li>
              <a href="#">{l5}</a>
            </li>
            }
           
            {l6 && 
             <li>
              <a href="#">{l6}</a>
            </li>
            }
           
          </ul>
        </div>
      </div>
    </div>
  );
}

export default CreateDropDown;
