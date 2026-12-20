import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
const AddDesign = () => {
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

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post("http://localhost:3000/design/add", design)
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
            <div className="card">
              <div className="card-body">
                <h4 className="card-title">Add Fashion design here</h4>
                <form onSubmit={handleSubmit}>
                  <div className="form-floating mb-3">
                    <input
                      type="text"
                      className="form-control"
                      name="formId1"
                      id="formId1"
                      placeholder=""
                      onChange={(e) =>
                        setDesign({ ...design, id: e.target.value })
                      }
                    />
                    <label for="formId1">Id</label>
                  </div>
                  <div className="form-floating mb-3">
                    <input
                      type="text"
                      className="form-control"
                      name="formId1"
                      id="formId1"
                      placeholder=""
                      onChange={(e) =>
                        setDesign({ ...design, designName: e.target.value })
                      }
                    />
                    <label for="formId1">Design Name</label>
                  </div>
                  <div className="form-floating mb-3">
                    <input
                      type="text"
                      className="form-control"
                      name="formId1"
                      id="formId1"
                      placeholder=""
                      onChange={(e) =>
                        setDesign({ ...design, designerName: e.target.value })
                      }
                    />
                    <label for="formId1">Designer Name</label>
                  </div>
                  <div className="form-floating mb-3">
                    <input
                      type="text"
                      className="form-control"
                      name="formId1"
                      id="formId1"
                      placeholder=""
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
                      onChange={(e) =>
                        setDesign({ ...design, demand: e.target.value })
                      }
                    />
                    <label for="formId1">demand</label>
                  </div>
                  <div className="form-floating mb-3">
                    <input
                      type="date"
                      className="form-control"
                      name="formId1"
                      id="formId1"
                      placeholder=""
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
                      onChange={(e) =>
                        setDesign({ ...design, status: e.target.value })
                      }
                    />
                    <label for="formId1">status</label>
                  </div>
                  <div className="form-floating mb-3">
                    <input
                      type="text"
                      className="form-control"
                      name="formId1"
                      id="formId1"
                      placeholder=""
                      onChange={(e) =>
                        setDesign({ ...design, designImage: e.target.value })
                      }
                    />
                    <label for="formId1">Design Image</label>
                  </div>
                  <button type="submit" className="btn btn-primary">
                    add design
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AddDesign;
