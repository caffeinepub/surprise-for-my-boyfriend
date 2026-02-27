import Array "mo:core/Array";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";



actor {
  include MixinStorage();

  type Photo = {
    url : Text;
    caption : Text;
    songData : ?Text;
  };

  type Reason = {
    text : Text;
    imageUrl : Text;
  };

  type TimelineEvent = {
    date : Text;
    description : Text;
    photo : ?Text;
  };

  let photos = Map.empty<Text, Photo>();
  let reasons = Map.empty<Nat, Reason>();
  let timeline = Map.empty<Nat, TimelineEvent>();
  var mainSong : ?Text = null;

  // Audio Functions
  public shared ({ caller }) func setMainSong(songData : Text) : async () {
    mainSong := ?songData;
  };

  public shared ({ caller }) func clearMainSong() : async () {
    mainSong := null;
  };

  public query ({ caller }) func getMainSong() : async ?Text {
    mainSong;
  };

  public shared ({ caller }) func setPhotoSong(index : Nat, songData : Text) : async () {
    let photoEntries = photos.toArray();
    if (index >= photoEntries.size()) {
      Runtime.trap("Photo index out of bounds");
    };

    let (key, photo) = photoEntries[index];
    photos.add(key, { photo with songData = ?songData });
  };

  public shared ({ caller }) func clearPhotoSong(index : Nat) : async () {
    let photoEntries = photos.toArray();
    if (index >= photoEntries.size()) {
      Runtime.trap("Photo index out of bounds");
    };

    let (key, photo) = photoEntries[index];
    photos.add(key, { photo with songData = null });
  };

  // Photo Gallery Functions
  public query ({ caller }) func getPhotos() : async [Photo] {
    [
      {
        url = "/assets/generated/image-8.png";
        caption = "Couple selfie in a restaurant";
        songData = null;
      },
      {
        url = "/assets/generated/image-7.png";
        caption = "Person holding a tablet with a heartfelt message";
        songData = null;
      },
      {
        url = "/assets/generated/image-8.png";
        caption = "Another angle of the couple";
        songData = null;
      },
      {
        url = "/assets/generated/image-7.png";
        caption = "Close-up of the tablet screen";
        songData = null;
      },
      {
        url = "/assets/generated/image-8.png";
        caption = "Smiling couple enjoying their time";
        songData = null;
      },
      {
        url = "/assets/generated/image-7.png";
        caption = "Tablet displaying a loving message";
        songData = null;
      },
    ];
  };

  public shared ({ caller }) func addPhoto(url : Text, caption : Text, songData : ?Text) : async () {
    photos.add(
      url,
      {
        url;
        caption;
        songData;
      },
    );
  };

  // Reasons Functions
  public shared ({ caller }) func addReason(id : Nat, text : Text, imageUrl : Text) : async () {
    reasons.add(id, { text; imageUrl });
  };

  // Timeline Functions
  public shared ({ caller }) func addTimelineEvent(id : Nat, date : Text, description : Text, photo : ?Text) : async () {
    timeline.add(id, { date; description; photo });
  };

  public query ({ caller }) func getTimeline() : async [TimelineEvent] {
    timeline.values().toArray();
  };

  // Storage Integration for Photos
  public shared ({ caller }) func uploadPhoto(file : Storage.ExternalBlob) : async Storage.ExternalBlob {
    file;
  };
};
