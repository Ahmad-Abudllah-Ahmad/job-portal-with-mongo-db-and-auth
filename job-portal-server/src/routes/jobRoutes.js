const express = require('express');
const router = express.Router();
const verifyToken = require('../middlewares/verifyToken');
const jobController = require('../controllers/jobController');

// Define routes
router.post('/post-job', verifyToken, jobController.postJob);
router.get('/all-jobs', jobController.getAllJobs);
router.get('/all-jobs/:id', jobController.getJobById);
router.get('/myJobs', verifyToken, jobController.getJobsByEmail); // Changed to use token instead of param
router.delete('/job/:id', verifyToken, jobController.deleteJob);
router.patch('/update-job/:id', verifyToken, jobController.updateJob);
router.post('/job/:id', jobController.submitApplication);
router.get('/all-salaries', jobController.getAllSalaries);
router.post('/subscribe', jobController.subscribeNewsletter);
router.get('/job-filters', jobController.getJobFilters);




module.exports = router;
