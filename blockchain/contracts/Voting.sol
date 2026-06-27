// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract Voting {

    struct Candidate {
        uint id;
        string name;
        uint voteCount;
    }

    mapping(uint => Candidate) public candidates;
    uint public totalCandidates;

    constructor(string[] memory candidateNames) {
        require(candidateNames.length > 0, "Add at least one candidate");

        for (uint i = 0; i < candidateNames.length; i++) {
            totalCandidates++;
            candidates[totalCandidates] = Candidate(
                totalCandidates,
                candidateNames[i],
                0
            );
        }
    }

    function vote(uint _candidateId) public {
        require(_candidateId > 0 && _candidateId <= totalCandidates, "Invalid candidate");
        candidates[_candidateId].voteCount++;
    }

    function getWinner() public view returns (uint, string memory, uint) {
        uint winningVoteCount = 0;
        uint winningId = 0;

        for (uint i = 1; i <= totalCandidates; i++) {
            if (candidates[i].voteCount > winningVoteCount) {
                winningVoteCount = candidates[i].voteCount;
                winningId = i;
            }
        }

        return (
            candidates[winningId].id,
            candidates[winningId].name,
            candidates[winningId].voteCount
        );
    }
}