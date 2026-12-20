import axios from "axios";
import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { NavLink, useNavigate, useParams } from "react-router-dom";

const ShowDesign = () => {
  const [design, setDesign] = useState({
    designName: "",
    designerName: "",
    category: "",
    demand: "",
    deliveryDate: "",
    status: "",
    designImage: "",
  });

  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`http://localhost:3000/design/design/${id}`)
      .then((result) => {
        setDesign(result.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [id]);

  const handleDelete = () => {
    axios
      .delete(`http://localhost:3000/design/${id}`)
      .then((result) => {
        navigate("/");
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <>
      <div className="container">
        <div className="row justify-content-center align-items-center g-2">
          <div className="col">
            <div className="card text-start">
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
                  name=""
                  id=""
                  className="btn btn-primary"
                  to="/"
                  role="button"
                >
                  back to home
                </NavLink>
                <NavLink
                  name=""
                  id=""
                  className="btn btn-primary"
                  to={`/edit/${id}`}
                  role="button"
                >
                  Edit Design
                </NavLink>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleDelete}
                >
                  delete
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ShowDesign;
