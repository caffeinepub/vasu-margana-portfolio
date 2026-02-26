import Map "mo:core/Map";
import Iter "mo:core/Iter";

actor {
  type Project = {
    title : Text;
    description : Text;
    link : ?Text;
    github : Text;
  };

  type Experience = {
    title : Text;
    startDate : Text;
    description : Text;
    github : Text;
  };

  type Skill = {
    category : Text;
    name : Text;
  };

  type PortfolioData = {
    fullName : Text;
    title : Text;
    location : Text;
    email : Text;
    website : Text;
    skills : [Skill];
    experience : [Experience];
    projects : [Project];
  };

  let skills = Map.empty<Text, [Text]>();
  let projects = Map.empty<Text, [Project]>();
  let experience = Map.empty<Text, [Experience]>();

  let initialState : PortfolioData = {
    fullName = "Vasu Mishra";
    title = "Data Scientist & ML Hobbyist";
    location = "India (Remote)";
    email = "mvasu1407@gmail.com";
    website = "https://github.com/VasuML07";
    skills = [
      { category = "Languages"; name = "Python" },
      { category = "ML/AI"; name = "TensorFlow" },
      { category = "ML/AI"; name = "PyTorch" },
      { category = "ML/AI"; name = "Scikit-Learn" },
      { category = "Data"; name = "NumPy" },
      { category = "Data"; name = "Pandas" },
      { category = "Data"; name = "Seaborn" },
      { category = "Deployment"; name = "Streamlit" },
      { category = "Tools"; name = "Git" }
    ];
    experience = [
      {
        title = "Machine Learning Practitioner";
        startDate = "Since December 2023";
        description = "Focused on developing and deploying machine learning models. Experience in computer vision, NLP, and data analytics.";
        github = "https://github.com/VasuML07";
      }
    ];
    projects = [
      {
        title = "NutriCalciPro";
        description = "";
        link = ?"https://nutricalcipro.streamlit.app/";
        github = "https://github.com/VasuML07/NutriCalciPro";
      },
      {
        title = "NeuralNetworkFromScratch";
        description = "";
        link = null;
        github = "https://github.com/VasuML07/NeuralNetworkfromscratch";
      },
      {
        title = "ZeroMemory";
        description = "";
        link = ?"https://zeromemory-mcupmffc8s3jjkkaphyjni.streamlit.app/";
        github = "https://github.com/VasuML07/ZeroMemory";
      },
      {
        title = "FakePrediction";
        description = "";
        link = ?"https://fakeprediction-a8wpvpp3uifhwxeduehaev.streamlit.app/";
        github = "https://github.com/VasuML07/fakeprediction";
      },
      {
        title = "Text-to-Image";
        description = "";
        link = ?"https://text-to-image-ksiwqntr2tbn5onze55tox.streamlit.app/";
        github = "https://github.com/VasuML07/text-to-image";
      }
    ];
  };

  public query ({ caller }) func getPortfolioData() : async PortfolioData {
    initialState;
  };

  public query ({ caller }) func getSkills() : async [Skill] {
    initialState.skills;
  };

  public query ({ caller }) func getProjects() : async [Project] {
    initialState.projects;
  };
};
