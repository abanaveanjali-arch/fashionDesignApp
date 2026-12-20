import axios from "axios";
import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { NavLink, useNavigate, useParams } from "react-router-dom";

const EditDesign = () => {
  const [design, setDesign] = useState({
    id: "",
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

  const handleEdit = (e) => {
    e.preventDefault();
    axios
      .put(`http://localhost:3000/design/${id}`, design)
      .then(() => {
        navigate("/");
      })
      .catch((err) => {
        console.log(err);
      });
  };
  return (
    <div>
      <div className="container">
        <div className="row justify-content-center align-items-center g-2">
          <div className="col">
            <div className="card">
              <div className="card-body">
                <h4 className="card-title">Edit design here</h4>
                <form onSubmit={handleEdit}>
                  <div className="form-floating mb-3">
                    <input
                      type="text"
                      className="form-control"
                      name="formId1"
                      id="formId1"
                      placeholder=""
                      value={design.id}
                      onChange={(e) =>
                        setDesign({ ...design, id: e.target.value })
                      }
                    />
                    <label for="formId1">id</label>
                  </div>
                  <div className="form-floating mb-3">
                    <input
                      type="text"
                      className="form-control"
                      name="formId1"
                      id="formId1"
                      placeholder=""
                      value={design.designName}
                      onChange={(e) =>
                        setDesign({ ...design, designName: e.target.value })
                      }
                    />
                    <label for="formId1">design Name</label>
                  </div>
                  <div className="form-floating mb-3">
                    <input
                      type="text"
                      className="form-control"
                      name="formId1"
                      id="formId1"
                      placeholder=""
                      value={design.designerName}
                      onChange={(e) =>
                        setDesign({ ...design, designerName: e.target.value })
                      }
                    />
                    <label for="formId1">designer Name</label>
                  </div>
                  <div className="form-floating mb-3">
                    <input
                      type="text"
                      className="form-control"
                      name="formId1"
                      id="formId1"
                      placeholder=""
                      value={design.category}
                      onChange={(e) =>
                        setDesign({ ...design, category: e.target.value })
                      }
                    />
                    <label for="formId1">category</label>
                  </div>
                  <div className="form-floating mb-3">
                    <input
                      type="text"
                      className="form-control"
                      name="formId1"
                      id="formId1"
                      placeholder=""
                      value={design.demand}
                      onChange={(e) =>
                        setDesign({ ...design, demand: e.target.value })
                      }
                    />
                    <label for="formId1">demand</label>
                  </div>
                  <div className="form-floating mb-3">
                    <input
                      type="text"
                      className="form-control"
                      name="formId1"
                      id="formId1"
                      placeholder=""
                      value={design.deliveryDate}
                      onChange={(e) =>
                        setDesign({ ...design, deliveryDate: e.target.value })
                      }
                    />
                    <label for="formId1">delivery date</label>
                  </div>
                  <div className="form-floating mb-3">
                    <input
                      type="text"
                      className="form-control"
                      name="formId1"
                      id="formId1"
                      placeholder=""
                      value={design.status}
                      onChange={(e) =>
                        setDesign({ ...design, status: e.target.value })
                      }
                    />
                    <label for="formId1">status</label>
                  </div>
                  <button type="submit" class="btn btn-primary">
                    edit design
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditDesign;
