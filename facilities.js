const facilities = [
  { id: 1, name: "Outpatient Department", status: "open" },
  { id: 2, name: "Emergency Care", status: "open" },
  { id: 3, name: "Pharmacy", status: "open" },
  { id: 4, name: "Laboratory", status: "open" }
];

function listOpenFacilities() {
  return facilities.filter((facility) => facility.status === "open");
}

console.log("Open Hospital Facilities:");
console.table(listOpenFacilities());
