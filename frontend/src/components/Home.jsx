import axios from "axios";
import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { NavLink } from "react-router-dom";

const Home = () => {
  const [designs, setDesigns] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3000/design/")
      .then((result) => {
        setDesigns(result.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <>
      <div className="container">
        <div className="row justify-content-center align-items-center g-2">
          {designs.map((design) => (
            <div className="col" key={design._id}>
              <div className="card">
                <img
                  className="card-img-top"
                  src={design.designImage}
                  alt="Title"
                />
                <div className="card-body">
                  <h4 className="card-title">{design.designName}</h4>
                  <p className="card-text">{design.designerName}</p>
                  <p>{design.category}</p>
                  <p>{design.demand}</p>
                  <p>{design.deliveryDate}</p>
                  <p>{design.status}</p>

                  <NavLink
                    
                    className="btn btn-primary"
                    to={`/${design._id}`}
                    
                  >
                    Read More
                  </NavLink>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Home;
