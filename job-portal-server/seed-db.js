const { MongoClient, ServerApiVersion } = require('mongodb');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const uri = process.env.MONGODB_URI;
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function seed() {
  try {
    await client.connect();
    const db = client.db("mernJobPortal");
    
    // 1. Migrate Jobs
    const jobsPath = path.join(__dirname, '../job-portal-client/public/jobs.json');
    if (fs.existsSync(jobsPath)) {
      const jobsData = JSON.parse(fs.readFileSync(jobsPath, 'utf8'));
      const jobsCollection = db.collection("demoJobs");
      
      // Clear existing data (optional but good for a clean seed)
      await jobsCollection.deleteMany({});
      
      const result = await jobsCollection.insertMany(jobsData);
      console.log(`${result.insertedCount} jobs migrated to demoJobs collection.`);
    } else {
      console.log("jobs.json not found at", jobsPath);
    }

    // 2. Migrate Salaries
    const salaryPath = path.join(__dirname, '../job-portal-client/public/salary.json');
    if (fs.existsSync(salaryPath)) {
      const salaryData = JSON.parse(fs.readFileSync(salaryPath, 'utf8'));
      const salaryCollection = db.collection("salaries");
      
      await salaryCollection.deleteMany({});
      
      const result = await salaryCollection.insertMany(salaryData);
      console.log(`${result.insertedCount} salaries migrated to salaries collection.`);
    } else {
      console.log("salary.json not found at", salaryPath);
    }

    console.log("Migration completed successfully!");
  } catch (error) {
    console.error("Migration failed:", error);
  } finally {
    await client.close();
  }
}

seed();
