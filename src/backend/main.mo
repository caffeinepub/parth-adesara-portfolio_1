import Map "mo:core/Map";
import Order "mo:core/Order";
import Text "mo:core/Text";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";

actor {
  type Message = {
    name : Text;
    email : Text;
    message : Text;
  };

  module Message {
    public func compare(message1 : Message, message2 : Message) : Order.Order {
      Text.compare(message1.email, message2.email);
    };
  };

  var nextId = 0;
  let messages = Map.empty<Nat, Message>();

  func addMessage(name : Text, email : Text, message : Text) {
    if (name.size() <= 1) { Runtime.trap("Name must have at least 2 characters.") };
    if (email.size() <= 3) { Runtime.trap("Email must have at least 3 characters.") };
    if (message.size() <= 10) { Runtime.trap("Message must have at least 10 characters.") };
    let id = nextId;
    let messageEntry : Message = {
      name;
      email;
      message;
    };
    messages.add(id, messageEntry);
    nextId += 1;
  };

  public shared ({ caller }) func submit(name : Text, email : Text, message : Text) : async () {
    addMessage(name, email, message);
  };

  public query ({ caller }) func getAll() : async [Message] {
    messages.values().toArray().sort();
  };
};
