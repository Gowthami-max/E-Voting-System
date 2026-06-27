const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

mongoose.connect("mongodb://127.0.0.1:27017/votingDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

const voterSchema = new mongoose.Schema({
  name: String,
  voterIdNumber: String,
  password: String,
  hasVoted: Boolean,
  observerHash: String,
  voteTimestamp: Date,
  voteStatus: String,
  role: String
});

const Voter = mongoose.model("Voter", voterSchema);

const firstNames = [
  "Arun", "Vijay", "Karthik", "Ravi", "Suresh",
  "Priya", "Divya", "Anitha", "Meena", "Lakshmi"
];

const lastNames = [
  "Kumar", "Raj", "Selvi", "Devi", "Nathan",
  "Babu", "Krishnan", "Mohan", "Vel", "Murugan"
];

function randomName() {
  const first = firstNames[Math.floor(Math.random() * firstNames.length)];
  const last = lastNames[Math.floor(Math.random() * lastNames.length)];
  return `${first} ${last}`;
}

async function seedVoters() {
  try {
    console.log("Seeding started...");

    let voters = [];

    for (let i = 1; i <= 10000; i++) {   
      let voterId = `TN2026${String(i).padStart(5, "0")}`;
      let hashedPassword = await bcrypt.hash(voterId, 10);

      voters.push({
        name: randomName(),
        voterIdNumber: voterId,
        password: hashedPassword,
        hasVoted: false,
        observerHash: null,
        voteTimestamp: null,
        voteStatus: "Pending",
        role: "voter"
      });
    }

    console.log("Inserting into database...");
    await Voter.insertMany(voters);

    console.log("10000 voters inserted successfully");
    mongoose.connection.close();
  } catch (error) {
    console.log("Error:", error);
  }
}

seedVoters();