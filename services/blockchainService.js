import { ethers } from "ethers";
import dotenv from "dotenv";
import SmartCityABI from "../artifacts/contracts/SmartCityDailyData.sol/SmartCityDailyData.json" assert { type: "json" };

dotenv.config();

// Provider (Alchemy / Sepolia)
const provider = new ethers.JsonRpcProvider(process.env.SEPOLIA_RPC_URL);

// Backend wallet (OWNER)
const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);

// Contract instance
const contract = new ethers.Contract(
  process.env.CONTRACT_ADDRESS,
  SmartCityABI.abi,
  wallet
);

//  STORE daily data (used by backend / Postman)
export async function storeDailyData({
  sensorId,
  date,
  avgTemperature,
  avgHumidity,
  avgAQI,
  avgWindSpeed,
  totalPrecipitation
}) {
  const tx = await contract.storeDailyData(
    sensorId,
    date,
    avgTemperature,
    avgHumidity,
    avgAQI,
    avgWindSpeed,
    totalPrecipitation
  );

  await tx.wait();
  return tx.hash;
}

//  READ daily data (used by frontend)
export async function getDailyData(sensorId, date) {
  const data = await contract.getDailyData(sensorId, date);

  return {
    avgTemperature: Number(data.avgTemperature),
    avgHumidity: Number(data.avgHumidity),
    avgAQI: Number(data.avgAQI),
    avgWindSpeed: Number(data.avgWindSpeed),
    totalPrecipitation: Number(data.totalPrecipitation),
    timestamp: Number(data.timestamp)
  };
}