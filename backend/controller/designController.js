const designModel = require("../model/designModel");

exports.addDesign = async (req, resp) => {
  const new_design = new designModel(req.body);
  const result = await new_design.save();
  resp.status(200).json(result);
};

exports.showDesigns = async (req, resp) => {
  const designs = await designModel.find();
  if (designs != null) {
    resp.status(200).json(designs);
  } else {
    resp.status(404).json({ message: "data not found" });
  }
};

exports.showDesign = async (req, resp) => {
  const design = await designModel.findById(req.params.id);
  if (design != null) {
    resp.status(200).json(design);
  } else {
    resp.status(404).json({ message: "not found" });
  }
};

exports.updateDesign = async (req, resp) => {
  const design = await designModel.findByIdAndUpdate(req.params.id, req.body);
  resp.status(200).json({ message: "data updated successfully" });
};

exports.deleteDesign = async (req, resp) => {
  const design = await designModel.findByIdAndDelete(req.params.id);
  if (design != null) {
    resp.status(200).json({ message: "data deleted successfully" });
  } else {
    resp.status(404).json({ message: "data not available" });
  }
};
