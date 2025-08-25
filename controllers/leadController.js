const Lead = require("../models/Lead");


exports.createLead = async (req, res) => {
  const lead = await Lead.create(req.body);
  res.status(201).json(lead);
};


exports.getLeads = async (req, res) => {
  const { page = 1, limit = 20, ...filters } = req.query;
  const query = {};

  
  if (filters.status) query.status = filters.status;
  if (filters.city) query.city = new RegExp(filters.city, "i");
  if (filters.source) query.source = filters.source;

  
  if (filters["score[gt]"]) query.score = { ...query.score, $gt: Number(filters["score[gt]"]) };
  if (filters["score[lt]"]) query.score = { ...query.score, $lt: Number(filters["score[lt]"]) };

  
  if (filters["createdAt[gte]"] || filters["createdAt[lte]"]) {
    query.createdAt = {};
    if (filters["createdAt[gte]"]) query.createdAt.$gte = new Date(filters["createdAt[gte]"]);
    if (filters["createdAt[lte]"]) query.createdAt.$lte = new Date(filters["createdAt[lte]"]);
  }

  const leads = await Lead.find(query)
    .skip((page - 1) * limit)
    .limit(Number(limit));

  const total = await Lead.countDocuments(query);
  res.json({
    data: leads,
    page: Number(page),
    limit: Number(limit),
    total,
    totalPages: Math.ceil(total / limit)
  });
};


exports.getLead = async (req, res) => {
  const lead = await Lead.findById(req.params.id);
  res.json(lead);
};


exports.updateLead = async (req, res) => {
  const lead = await Lead.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(lead);
};


exports.deleteLead = async (req, res) => {
  await Lead.findByIdAndDelete(req.params.id);
  res.json({ message: "Lead deleted" });
};
