export const CIVS=[
{name:"Roman Empire",leader:"Augustus",color:"#d5a35e",bonus:"Legions",desc:"+1 starting warrior"},
{name:"Ancient Egypt",leader:"Hatshepsut",color:"#e5c66c",bonus:"River Kingdom",desc:"Farms produce +1 food"},
{name:"Maurya Empire",leader:"Ashoka",color:"#d77e70",bonus:"Grand Roads",desc:"Cities begin with extra culture"},
{name:"Ancient Greece",leader:"Pericles",color:"#77a9c5",bonus:"Philosophy",desc:"Research costs 10% less"},
{name:"Persian Empire",leader:"Cyrus",color:"#b18cc7",bonus:"Royal Roads",desc:"Trade generates extra gold"},
{name:"Han China",leader:"Emperor Wu",color:"#cf766d",bonus:"Silk Road",desc:"Extra starting science"},
{name:"Carthage",leader:"Hannibal",color:"#8db69b",bonus:"Seafarers",desc:"Coastal cities grow faster"},
{name:"Babylon",leader:"Hammurabi",color:"#b6a16c",bonus:"Astronomy",desc:"Starts with Writing"},
{name:"Aztec Empire",leader:"Ahuitzotl",color:"#8cae63",bonus:"Tribute",desc:"Conquest grants gold"},
{name:"Macedon",leader:"Alexander",color:"#8e9bc9",bonus:"Companions",desc:"+1 starting cavalry"}
];
export const ERAS=["Ancient","Classical","Medieval","Renaissance","Industrial","Modern","Contemporary"];
export const TECHS=[
{id:"agriculture",name:"Agriculture",era:0,cost:8,desc:"Farms and food production",unlock:"Farm"},
{id:"writing",name:"Writing",era:0,cost:10,desc:"Libraries and knowledge",requires:["agriculture"]},
{id:"bronze",name:"Bronze Working",era:0,cost:12,desc:"Stronger infantry",requires:["agriculture"]},
{id:"mathematics",name:"Mathematics",era:1,cost:20,desc:"Engineering and roads",requires:["writing"]},
{id:"currency",name:"Currency",era:1,cost:22,desc:"Markets and trade",requires:["writing"]},
{id:"iron",name:"Iron Working",era:1,cost:25,desc:"Advanced armies",requires:["bronze"]},
{id:"education",name:"Education",era:2,cost:35,desc:"Universities",requires:["mathematics"]},
{id:"machinery",name:"Machinery",era:2,cost:38,desc:"Improved production",requires:["iron"]},
{id:"navigation",name:"Navigation",era:2,cost:36,desc:"Ocean exploration",requires:["currency"]},
{id:"printing",name:"Printing Press",era:3,cost:50,desc:"Culture and science",requires:["education"]},
{id:"gunpowder",name:"Gunpowder",era:3,cost:55,desc:"Early firearms",requires:["machinery"]},
{id:"steam",name:"Steam Power",era:4,cost:75,desc:"Industrial production",requires:["gunpowder"]},
{id:"electricity",name:"Electricity",era:4,cost:85,desc:"Modern infrastructure",requires:["steam"]},
{id:"combustion",name:"Combustion",era:4,cost:90,desc:"Motor transport",requires:["steam"]},
{id:"flight",name:"Flight",era:5,cost:110,desc:"Aircraft and air travel",requires:["combustion"]},
{id:"computing",name:"Computing",era:5,cost:125,desc:"Digital age",requires:["electricity"]},
{id:"nuclear",name:"Nuclear Physics",era:5,cost:145,desc:"Civilian nuclear energy and strategic deterrence",requires:["computing"]},
{id:"robotics",name:"Robotics",era:6,cost:180,desc:"Automation and advanced industry",requires:["computing"]},
{id:"ai",name:"Artificial Intelligence",era:6,cost:210,desc:"Advanced research and automation",requires:["robotics"]},
{id:"space",name:"Space Exploration",era:6,cost:230,desc:"Reach beyond the world",requires:["ai","flight"]}
];