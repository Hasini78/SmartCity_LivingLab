import smartCityContract from "../services/blockchainService.js";

const test = async () => {
  try {
    const owner = await smartCityContract.owner();
    console.log("Contract owner:", owner);
  } catch (error) {
    console.error("Blockchain connection failed:", error);
  }
};

test();