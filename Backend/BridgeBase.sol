// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract BridgeBaseAI {
    event DecisionLogged(string decision, bool compliance);

    function logAudit(string memory _decision, bool _compliance) public {
        emit DecisionLogged(_decision, _compliance);
    }
}