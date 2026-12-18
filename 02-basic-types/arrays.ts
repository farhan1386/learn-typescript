export {};

let activeProductPrices: number[] = [];

activeProductPrices.push(2200);

for (let i = 0; i < activeProductPrices.length; i++) {
  if (activeProductPrices[i] > 1000) {
    console.log(`Premium Tier Item Base Price Assessment: $${activeProductPrices[i]}`);
  }
}

let weeklyStoreSchedule: string[] = [
  "Monday Shift A",
  "Tuesday Shift A",
  "Wednesday Shift A",
  "Thursday Shift A",
  "Friday Shift B",
  "Saturday Shift B",
  "Sunday Closed"
];

for (let j = 0; j < weeklyStoreSchedule.length; j++) {
  console.log(`Store Status Day ${j + 1}: ${weeklyStoreSchedule[j]}`);
}
