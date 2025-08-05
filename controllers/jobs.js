const asyncWrapperMiddleWare = require('../middleware/async-wrapper');
const Job = require('../models/Job');
const { customErrorBuilder } = require('../errors/custom-error');

const getAllJobs = asyncWrapperMiddleWare(async (req, res) => {
  const userId = req.user.userId;
  const jobs = await Job.find({ createdBy: userId }).sort('createdAt');
  res.status(201).json({ count: jobs.length, jobs });
});

const getJob = asyncWrapperMiddleWare(async (req, res, next) => {
  const {
    user: { userId },
    params: { id: jobId },
  } = req;

  const job = await Job.findOne({ _id: jobId, createdBy: userId });

  if (!job)
    return next(customErrorBuilder(`No Job with id: ${jobId} was found!`, 404));

  res.status(201).json({ job });
});

const createJob = asyncWrapperMiddleWare(async (req, res) => {
  const userId = req.user.userId;
  req.body.createdBy = userId;
  const job = await Job.create(req.body);
  res.status(201).json({ job });
});

const updateJob = asyncWrapperMiddleWare(async (req, res, next) => {
  const {
    user: { userId },
    params: { id: jobId },
    body: { company, position },
  } = req;

  if (!company || !position)
    return next(
      customErrorBuilder(`Company and Position fields must be provided!`, 404)
    );

  const updatedJob = await Job.findOneAndUpdate(
    { _id: jobId, createdBy: userId },
    req.body,
    { new: true, runValidators: true }
  );

  if (!updatedJob)
    return next(customErrorBuilder(`No Job with id: ${jobId} was found!`, 404));

  res.status(201).json({ job: updatedJob });
});

const deleteJob = asyncWrapperMiddleWare(async (req, res) => {
  const {
    user: { userId },
    params: { id: jobId },
  } = req;

  const deletedJob = await Job.findOneAndDelete({
    _id: jobId,
    createdBy: userId,
  });

  if (!deletedJob)
    return next(customErrorBuilder(`No Job with id: ${jobId} was found!`, 404));

  res.status(201).json({ job: deletedJob });
});

module.exports = { getAllJobs, getJob, createJob, updateJob, deleteJob };
