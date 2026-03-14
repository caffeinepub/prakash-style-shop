import Map "mo:core/Map";
import Text "mo:core/Text";

actor {
  // Hair Style Types and Storage
  type HairStyle = {
    name : Text;
    description : Text;
    category : Text;
  };

  let hairStyles = Map.empty<Text, HairStyle>();

  // Haircut Guide Types and Storage
  type HaircutGuide = {
    title : Text;
    steps : Text;
  };

  let haircutGuides = Map.empty<Text, HaircutGuide>();

  // Public Queries
  public query ({ caller }) func getHairStyle(name : Text) : async ?HairStyle {
    hairStyles.get(name);
  };

  public query ({ caller }) func getAllHairStyles() : async [HairStyle] {
    hairStyles.values().toArray();
  };

  public query ({ caller }) func getHaircutGuide(title : Text) : async ?HaircutGuide {
    haircutGuides.get(title);
  };

  public query ({ caller }) func getAllHaircutGuides() : async [HaircutGuide] {
    haircutGuides.values().toArray();
  };
};
