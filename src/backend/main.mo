import Map "mo:core/Map";
import Text "mo:core/Text";
import Int "mo:core/Int";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public type UserProfile = {
    name : Text;
    email : ?Text;
    fitnessGoals : ?Text;
  };

  type Exercise = {
    name : Text;
    exerciseType : {
      #weightAndReps : {
        weight : Float;
        reps : Nat;
      };
      #timed : {
        durationSeconds : Nat;
      };
    };
  };

  type Routine = {
    id : Text;
    name : Text;
    exercises : [Exercise];
  };

  type WorkoutSession = {
    routineId : Text;
    exercises : [Exercise];
    timestamp : Int;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();
  let routines = Map.empty<Principal, Map.Map<Text, Routine>>();
  let workoutHistory = Map.empty<Principal, Map.Map<Text, WorkoutSession>>();

  // User Profile Management
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Routine Management
  public shared ({ caller }) func createRoutine(id : Text, name : Text, exercises : [Exercise]) : async Routine {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create routines");
    };

    let userMap = switch (routines.get(caller)) {
      case (null) { Map.empty<Text, Routine>() };
      case (?map) { map };
    };

    if (userMap.containsKey(id)) {
      Runtime.trap("Routine with given ID already exists");
    };

    let routine = { id; name; exercises };
    userMap.add(id, routine);
    routines.add(caller, userMap);
    routine;
  };

  public query ({ caller }) func listRoutines() : async [Routine] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can list routines");
    };

    switch (routines.get(caller)) {
      case (null) { [] };
      case (?userMap) { userMap.values().toArray() };
    };
  };

  public query ({ caller }) func getRoutine(id : Text) : async ?Routine {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view routines");
    };

    switch (routines.get(caller)) {
      case (null) { null };
      case (?userMap) { userMap.get(id) };
    };
  };

  public shared ({ caller }) func updateRoutine(id : Text, name : Text, exercises : [Exercise]) : async Routine {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update routines");
    };

    switch (routines.get(caller)) {
      case (null) { Runtime.trap("No routines found for this user") };
      case (?userMap) {
        switch (userMap.get(id)) {
          case (null) { Runtime.trap("Routine not found") };
          case (?_) {
            let updatedRoutine = { id; name; exercises };
            userMap.add(id, updatedRoutine);
            routines.add(caller, userMap);
            updatedRoutine;
          };
        };
      };
    };
  };

  public shared ({ caller }) func deleteRoutine(id : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can delete routines");
    };

    switch (routines.get(caller)) {
      case (null) { Runtime.trap("No routines found for this user") };
      case (?userMap) {
        if (not userMap.containsKey(id)) {
          Runtime.trap("Routine not found");
        };
        userMap.remove(id);
      };
    };
  };

  // Workout Session Management
  public shared ({ caller }) func logWorkoutSession(session : WorkoutSession) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can log workout sessions");
    };

    let sessionMap = switch (workoutHistory.get(caller)) {
      case (null) { Map.empty<Text, WorkoutSession>() };
      case (?map) { map };
    };
    
    let sessionId = session.routineId.concat(session.timestamp.toText());
    sessionMap.add(sessionId, session);
    workoutHistory.add(caller, sessionMap);
  };

  public query ({ caller }) func getWorkoutHistory() : async [WorkoutSession] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view workout history");
    };

    switch (workoutHistory.get(caller)) {
      case (null) { [] };
      case (?sessionMap) { sessionMap.values().toArray() };
    };
  };
};
