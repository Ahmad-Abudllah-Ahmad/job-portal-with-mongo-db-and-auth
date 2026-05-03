const { ObjectId } = require('mongodb');
const { getDB } = require('../config/db');

// Collection reference helper
const getJobsCollection = () => getDB().collection("demoJobs");
const getApplicationsCollection = () => getDB().collection("applications");
const getSalariesCollection = () => getDB().collection("salaries");
const getSubscribersCollection = () => getDB().collection("subscribers");

// @desc    Post a new job
// @route   POST /post-job
exports.postJob = async (req, res) => {
  try {
    const body = req.body;
    body.createAt = new Date();
    // Data Isolation: Link job to the authenticated user's ID
    body.postedByUserId = req.user.userId; 
    
    const result = await getJobsCollection().insertOne(body);
    
    if (result.insertedId) {
      return res.status(200).send(result);
    } else {
      return res.status(404).send({
        message: "Failed to post job! Try again later",
        status: false
      });
    }
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};

// @desc    Get all jobs
// @route   GET /all-jobs
exports.getAllJobs = async (req, res) => {
  try {
    const jobs = await getJobsCollection().find({}).toArray();
    res.send(jobs);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};

// @desc    Get single job by ID
// @route   GET /all-jobs/:id
exports.getJobById = async (req, res) => {
  try {
    const id = req.params.id;
    const job = await getJobsCollection().findOne({
      _id: new ObjectId(id)
    });
    if (!job) {
      return res.status(404).send({ message: "Job not found" });
    }
    res.send(job);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};

// @desc    Get jobs by current user (Data Isolation)
// @route   GET /myJobs
exports.getJobsByEmail = async (req, res) => {
  try {
    const userId = req.user.userId;
    const jobs = await getJobsCollection().find({ postedByUserId: userId }).toArray();
    res.send(jobs);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};

// @desc    Delete a job
// @route   DELETE /job/:id
exports.deleteJob = async (req, res) => {
  try {
    const id = req.params.id;
    const userId = req.user.userId;
    
    // Data Isolation: Verify ownership before delete
    const filter = { _id: new ObjectId(id), postedByUserId: userId };
    const result = await getJobsCollection().deleteOne(filter);
    
    if (result.deletedCount === 0) {
      return res.status(403).json({ message: "You don't have permission to delete this job or job not found" });
    }
    res.send(result);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};

// @desc    Update a job
// @route   PATCH /update-job/:id
exports.updateJob = async (req, res) => {
  try {
    const id = req.params.id;
    const userId = req.user.userId;
    const jobData = req.body;
    
    // Data Isolation: Verify ownership before update
    const filter = { _id: new ObjectId(id), postedByUserId: userId };
    const options = { upsert: false }; // Don't upsert if not owned
    const updateDoc = {
      $set: {
        ...jobData
      },
    };

    const result = await getJobsCollection().updateOne(filter, updateDoc, options);
    
    if (result.matchedCount === 0) {
      return res.status(403).json({ message: "You don't have permission to update this job or job not found" });
    }
    res.send(result);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};

// @desc    Submit job application
// @route   POST /job/:id
exports.submitApplication = async (req, res) => {
  try {
    const { jobId, resumeLink } = req.body;
    const newApplication = {
      jobId,
      resumeLink,
      submittedAt: new Date()
    };
    
    const result = await getApplicationsCollection().insertOne(newApplication);
    res.json({ message: 'Application submitted successfully!', application: result });
  } catch (error) {
    console.error('Error saving application:', error.message);
    res.status(500).json({ message: 'Server Error' });
  }
};
// @desc    Get all salaries
// @route   GET /all-salaries
exports.getAllSalaries = async (req, res) => {
  try {
    const salaries = await getSalariesCollection().find({}).toArray();
    res.send(salaries);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};

// @desc    Subscribe to newsletter
// @route   POST /subscribe
exports.subscribeNewsletter = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).send({ message: "Email is required" });
    }
    
    // Check if already subscribed
    const existing = await getSubscribersCollection().findOne({ email });
    if (existing) {
      return res.status(200).send({ message: "Already subscribed!" });
    }

    const result = await getSubscribersCollection().insertOne({ 
      email, 
      subscribedAt: new Date() 
    });
    res.status(200).send(result);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};

// @desc    Get distinct filters (location, employment type, etc.)
// @route   GET /job-filters
exports.getJobFilters = async (req, res) => {
  try {
    const jobs = await getJobsCollection().find({}).toArray();
    
    const locations = [...new Set(jobs.map(job => job.jobLocation))].filter(Boolean);
    const employmentTypes = [...new Set(jobs.map(job => job.employmentType))].filter(Boolean);
    const experienceLevels = [...new Set(jobs.map(job => job.experienceLevel))].filter(Boolean);
    const salaryTypes = [...new Set(jobs.map(job => job.salaryType))].filter(Boolean);

    res.status(200).send({
      locations,
      employmentTypes,
      experienceLevels,
      salaryTypes
    });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};

