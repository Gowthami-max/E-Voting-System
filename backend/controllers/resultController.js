const Election = require("../models/Election");
const Candidate = require("../models/Candidate");

exports.getResults = async (req, res) => {
  try {
    const election = await Election.findOne();

    if (!election) {
      return res.status(404).json({ message: "Election not found" });
    }

    if (new Date() < election.votingEndTime) {
      return res.status(403).json({ message: "Voting is still ongoing" });
    }

    if (!election.isResultPublished) {
      return res.status(403).json({ message: "Results not published yet" });
    }
    if (candidates.length > 1 &&
    candidates[0].voteCount === candidates[1].voteCount) {
    // handle tie
    }

    // 🔥 1️⃣ Sort candidates by highest votes
    const candidates = await Candidate.find()
      .select("name party voteCount")
      .sort({ voteCount: -1 });

    // 🔥 2️⃣ ADD WINNER HERE
    const winner = candidates.length > 0 ? candidates[0] : null;

    res.json({
      message: "Election Results",
      totalCandidates: candidates.length,
      winner: winner
        ? {
            name: winner.name,
            party: winner.party,
            votes: winner.voteCount,
          }
        : null,
      results: candidates,
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch results" });
  }
};