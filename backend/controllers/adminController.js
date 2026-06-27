const Candidate = require("../models/Candidate");
const Election = require("../models/Election");

// Add Candidate
exports.addCandidate = async (req, res) => {
  try {
    const { name, party, manifesto } = req.body;

    const candidate = await Candidate.create({
      name,
      party,
      manifesto,
      addedBy: req.user.id,
    });

    res.json({ message: "Candidate added", candidate });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Configure Election Time
exports.configureElection = async (req, res) => {
  try {
    const { startTime, endTime } = req.body;

    let election = await Election.findOne();

    if (!election) {
      election = await Election.create({
        votingStartTime: startTime,
        votingEndTime: endTime,
        isVotingOpen: false,
      });
    } else {
      election.votingStartTime = startTime;
      election.votingEndTime = endTime;
      await election.save();
    }

    res.json({ message: "Election configured", election });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Open Voting
exports.openVoting = async (req, res) => {
  const election = await Election.findOne();
  if (!election)
    return res.status(400).json({ message: "Election not configured" });

  election.isVotingOpen = true;
  await election.save();

  res.json({ message: "Voting opened" });
};

// Close Voting
exports.closeVoting = async (req, res) => {
  const election = await Election.findOne();
  if (!election)
    return res.status(400).json({ message: "Election not configured" });

  election.isVotingOpen = false;
  await election.save();

  res.json({ message: "Voting closed" });
};

// Publish Results
exports.publishResults = async (req, res) => {
  const election = await Election.findOne();
  if (!election)
    return res.status(400).json({ message: "Election not configured" });

  election.isResultPublished = true;
  await election.save();

  res.json({ message: "Results published" });
};
