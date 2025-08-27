// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract Voting {
    struct Candidate {
        uint256 id;
        string name;
        uint256 voteCount;
    }

    struct Vote {
        address voter;
        uint256 candidateId;
    }

    mapping(uint256 => Candidate) public candidates;
    Vote[] public votes;
    
    constructor() {
        candidates[1] = Candidate(1, "John Anderson", 0);
        candidates[2] = Candidate(2, "Sarah Williams", 0);
        candidates[3] = Candidate(3, "Michael Johnson", 0);
    }
    
    function vote(uint256 _candidateId) public {
        candidates[_candidateId].voteCount++;
        votes.push(Vote({
            voter: msg.sender,
            candidateId: _candidateId
        }));
    }
    
    // Get candidate details (id, name, voteCount)
    function getCandidate(uint256 _candidateId) public view returns (uint256, string memory, uint256) {
        Candidate memory candidate = candidates[_candidateId];
        return (candidate.id, candidate.name, candidate.voteCount);
    }
    
    // Get total number of votes cast
    function getTotalVotes() public view returns (uint256) {
        return votes.length;
    }
}