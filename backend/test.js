const { castVote, getVoteCount } = require("./blockchain");

async function test() {
  console.log(await getVoteCount());
  console.log(await castVote());
  console.log(await getVoteCount());
}

test();