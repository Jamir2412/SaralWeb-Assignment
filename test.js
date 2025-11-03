import fs from "fs";
import   mergeTimeRanges  from "./my_module.js";

// Read input JSON file
const data = JSON.parse(fs.readFileSync("./input.json"));
const { ranges, threshold } = data;

// calling function to merge over-lapping intervals
const nonOverLappingIntervals = mergeTimeRanges(ranges, threshold);

//console logging the non-overlapping, sorted intervals
console.log(JSON.stringify(nonOverLappingIntervals, null, 0));