// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract SmartCityDailyData {

    // admin (backend wallet)
    address public owner;

    constructor() {
        owner = msg.sender;
    }

    modifier onlyOwner() {
        require(msg.sender == owner, "Not authorized");
        _;
    }

    struct DailyAggregate {
        uint256 avgTemperature;
        uint256 avgHumidity;
        uint256 avgAQI;
        uint256 avgWindSpeed;
        uint256 totalPrecipitation;
        uint256 timestamp; // start of day
    }

    event DailyDataStored(
    string sensorId,
    uint256 date,
    uint256 timestamp
    );

    // sensorId => date => DailyAggregate
    mapping(string => mapping(uint256 => DailyAggregate)) private dailyData;

    // store daily aggregated data
    function storeDailyData(
        string memory sensorId,
        uint256 date,
        uint256 avgTemperature,
        uint256 avgHumidity,
        uint256 avgAQI,
        uint256 avgWindSpeed,
        uint256 totalPrecipitation
    ) external onlyOwner {
        dailyData[sensorId][date] = DailyAggregate(
            avgTemperature,
            avgHumidity,
            avgAQI,
            avgWindSpeed,
            totalPrecipitation,
            block.timestamp
        );

        emit DailyDataStored(sensorId, date, block.timestamp);
    }

    // get data for a sensor on a specific day
    function getDailyData(
        string memory sensorId,
        uint256 date
    ) external view returns (DailyAggregate memory) {
        return dailyData[sensorId][date];
    }
}