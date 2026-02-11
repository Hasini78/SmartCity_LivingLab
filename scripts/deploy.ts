import { network } from "hardhat";

async function main() {
  const { ethers } = await network.connect({
    network: "sepolia",
    chainType: "l1",
  });

  const SmartCityDailyData = await ethers.getContractFactory(
    "SmartCityDailyData"
  );

  const contract = await SmartCityDailyData.deploy();

  await contract.waitForDeployment();

  console.log(
    "SmartCityDailyData deployed to:",
    await contract.getAddress()
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});