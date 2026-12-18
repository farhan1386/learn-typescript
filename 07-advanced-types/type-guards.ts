export {};

type DigitalProduct = { name: string; downloadUrl: string };
type PhysicalProduct = { name: string; shippingAddress: string };

function processItem(item: DigitalProduct | PhysicalProduct) {
  if ("downloadUrl" in item) {
    console.log(item.downloadUrl);
  } else {
    console.log(item.shippingAddress);
  }
}

processItem({ name: "Ebook", downloadUrl: "https://example.com" });
