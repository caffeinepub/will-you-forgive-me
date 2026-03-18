import Runtime "mo:core/Runtime";

actor {
  var isAccepted : ?Bool = null;

  public shared ({ caller }) func submitResponse(response : Bool) : async () {
    switch (isAccepted) {
      case (null) { isAccepted := ?response };
      case (_) { Runtime.trap("Response has already been recorded.") };
    };
  };

  public query ({ caller }) func getResponse() : async ?Bool {
    isAccepted;
  };
};
