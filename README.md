# Smart City Living Lab — Blockchain + Backend

## Overview

This project implements a Smart City environmental monitoring system with:  

- Sensors collecting data (temperature, humidity, AQI, windSpeed, precipitation)  
- Daily aggregation of sensor data  
- Blockchain verification using Ethereum (Sepolia)  
- REST APIs to fetch and verify data  
- Cron jobs to automate data import and aggregation  

The backend uses **Node.js, Express, MongoDB, Hardhat, and ethers.js**.

---

## Project Structure

/controllers → API controllers
/models → Mongoose models
/routes → API routes
/services → Helper services (e.g., Kaggle data import)
/config → DB config, cron job
/abis → Smart contract ABI
/helpers → Optional helpers (verifyAllSensors, etc.)
server.js → Main Express server
.env.example → Environment variable template


---

## Hardhat / Contract Deployment

### Deploying Contracts

1. Make sure you have Hardhat installed:

npm install --save-dev hardhat
Compile contracts:

npx hardhat compile
Deploy to Sepolia:

npx hardhat run scripts/deploy.js --network sepolia
Set your Sepolia private key in .env as PRIVATE_KEY

Update CONTRACT_ADDRESS in your .env after deployment

Note: Use a single backend wallet for storing hashes. Friends/users only need API access — no need for their own Metamask.

Backend Setup
1. Installation
git clone <repo-url>
cd <repo-folder>
npm install
cp .env.example .env

# Fill in the values: PORT, MONGO_URI, CONTRACT_ADDRESS, SEPOLIA_RPC_URL, PRIVATE_KEY
2. Running the Backend
node server.js
Cron jobs automatically run:

Every 4 hours: Import Kaggle sensor data

Daily at 2 AM: Aggregate daily sensor data + push hash to blockchain

3. Cron Jobs
cron.js handles automation:

importKaggleData() → every 4 hours

aggregateDailyData() → daily at 2 AM

Timezone is set to IST (Asia/Kolkata)

Logging can optionally be persisted via Winston

API Endpoints
Sensor Data
POST /api/sensor-data → Insert a new sensor reading

GET /api/sensor-data/:sensorId → Last 50 readings

Daily Data
GET /api/daily-data?days=30 → Fetch last N days of aggregated daily readings

GET /api/daily-data/verify/:sensorId/:date → Verify hash vs blockchain for a sensor/date

Verification is read-only; no gas cost. Only the backend wallet signs transactions.

Database Models
Sensor
sensorId, location, coordinates, status

SensorData
temperature, humidity, AQI, windSpeed, precipitation, sensorId, timestamp

DailyData
date, sensorId, temperature, humidity, airQuality, windSpeed, precipitation, dataHash

Deployment Notes
Remove .env from the repo; 
only commit .env.example

Use PM2 or another process manager for production backend

Make sure MongoDB is accessible for cron jobs

Backend uses a single wallet to push hashes; friends/users can read via API only

Optional Enhancements
Automatic verification of all sensors after aggregation (verifyAllSensors)

Store verification logs in MongoDB for auditing

Frontend integration for cards and graphs (temperature, humidity, AQI, etc.)

