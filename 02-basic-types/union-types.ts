export {};

type UniqueIdentifier = string | number;

type SearchQuery = {
  criteria: UniqueIdentifier;
  resultLimit: number;
};

function executeInventoryQuery(query: SearchQuery): string {
  if (typeof query.criteria === "string") {
    return `Querying cloud inventory database engine via alphanumeric SKU partition token key: ${query.criteria.trim()}`;
  }
  return `Querying internal cache system registry via legacy numerical barcode database address slot index: ${query.criteria}`;
}

const cloudSearch: SearchQuery = {
  criteria: "   SKU-B5541A   ",
  resultLimit: 10
};

const internalSearch: SearchQuery = {
  criteria: 9940212,
  resultLimit: 1
};

console.log(executeInventoryQuery(cloudSearch));
console.log(executeInventoryQuery(internalSearch));
