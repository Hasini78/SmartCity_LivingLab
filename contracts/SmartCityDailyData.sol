// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract SmartCityDailyData {

    address public owner;

    constructor() {
        owner = msg.sender;
    }

    modifier onlyOwner() {
        require(msg.sender == owner, "Not authorized");
        _;
    }

    event DailyHashStored(
        string sensorId,
        uint256 date,
        bytes32 dataHash,
        uint256 timestamp
    );

    // sensorId => date => hash
    mapping(string => mapping(uint256 => bytes32)) private dailyHashes;

    function storeDailyHash(
        string memory sensorId,
        uint256 date,
        bytes32 dataHash
    ) external onlyOwner {

        require(dataHash != bytes32(0), "Invalid hash");

        dailyHashes[sensorId][date] = dataHash;

        emit DailyHashStored(
            sensorId,
            date,
            dataHash,
            block.timestamp
        );
    }

    function getDailyHash(
        string memory sensorId,
        uint256 date
    ) external view returns (bytes32) {
        return dailyHashes[sensorId][date];
    }
}