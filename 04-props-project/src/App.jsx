import React from "react";
import Card from "./Components/Card";

const App = () => {
  const jobOpenings = [
    {
      brandLogo:
        "https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg",
      companyName: "Meta",
      datePosted: "5 days ago",
      post: "Senior Frontend Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$120/hr",
      location: "Mumbai, India",
    },
    {
      brandLogo:
        "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
      companyName: "Apple",
      datePosted: "2 weeks ago",
      post: "iOS Developer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$105/hr",
      location: "Bengaluru, India",
    },
    {
      brandLogo:
        "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
      companyName: "Amazon",
      datePosted: "3 days ago",
      post: "Cloud Solutions Architect",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$115/hr",
      location: "Hyderabad, India",
    },
    {
      brandLogo:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Netflix_logo.svg/1280px-Netflix_logo.svg.png",
      companyName: "Netflix",
      datePosted: "10 weeks ago",
      post: "UI/UX Product Designer",
      tag1: "Part Time",
      tag2: "Senior Level",
      pay: "$130/hr",
      location: "Mumbai, India",
    },
    {
      brandLogo:
        "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
      companyName: "Google",
      datePosted: "1 day ago",
      post: "Software Engineer - AI/ML",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$95/hr",
      location: "Bengaluru, India",
    },
    {
      brandLogo:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/1200px-Microsoft_logo.svg.png",
      companyName: "Microsoft",
      datePosted: "4 days ago",
      post: "Full Stack Web Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$85/hr",
      location: "Noida, India",
    },
    {
      brandLogo:
        "https://upload.wikimedia.org/wikipedia/sco/2/21/Nvidia_logo.svg",
      companyName: "NVIDIA",
      datePosted: "3 weeks ago",
      post: "Deep Learning Systems Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$140/hr",
      location: "Pune, India",
    },
    {
      brandLogo:
        "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg",
      companyName: "IBM",
      datePosted: "6 days ago",
      post: "Data Analyst",
      tag1: "Part Time",
      tag2: "Junior Level",
      pay: "$65/hr",
      location: "Gurugram, India",
    },
    {
      brandLogo:
        "https://upload.wikimedia.org/wikipedia/commons/7/7c/AMD_Logo.svg",
      companyName: "AMD",
      datePosted: "1 week ago",
      post: "Embedded Firmware Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$90/hr",
      location: "Hyderabad, India",
    },
    {
      brandLogo:
        "https://upload.wikimedia.org/wikipedia/commons/0/08/Cisco_logo_blue_2016.svg",
      companyName: "Cisco",
      datePosted: "5 weeks ago",
      post: "Network Security Engineer",
      tag1: "Part Time",
      tag2: "Senior Level",
      pay: "$110/hr",
      location: "Chennai, India",
    },
  ];

  return (
    <div className="parent">
      {jobOpenings.map(function (elem) {
        return (
          <div>
            <Card
              companyName={elem.companyName}
              brandLogo={elem.brandLogo}
              datePosted={elem.datePosted}
              post={elem.post}
              tag1={elem.tag1}
              tag2={elem.tag2}
              pay={elem.pay}
              location={elem.location}
            />
          </div>
        );
      })}
    </div>
  );
};

export default App;
