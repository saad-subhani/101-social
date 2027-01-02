export const services = [
  ["Social Strategy", "Find your audience.", "Who needs to hear from you, where will they find you and what should they do next? We turn those answers into a plan your team can use each week.", "A channel plan, editorial themes and a scorecard for your first campaign.", 9],
  ["Social Media Management", "A team behind every post.", "We run your Instagram and TikTok day to day, from planning the next Reel to answering the questions it brings in.", "A publishing calendar, community replies and a monthly review of organic growth.", "project-1"],
  ["Content Creation", "From shot list to final cut.", "We direct shoots, film short videos and photograph products in context. Each edit is designed for the feed where it will appear.", "Creative direction, professional videography, stills and platform edits.", 4],
  ["AI Content Production", "Create without a shoot.", "We build stills and motion from product references, testing settings and lighting before developing the selected concept.", "A visual treatment, image variations and short video sequences reviewed against your brand guidelines.", 10],
  ["Influencer Marketing", "Put a face to the story.", "We match brands with creators and celebrities whose audiences fit the brief, then manage partnerships from outreach through publication.", "A talent shortlist, creator briefs, content approvals and campaign reporting.", 12],
  ["Paid Social Advertising", "Test what earns a response.", "We run paid social campaigns, compare creative variations and move budget towards the ads that deliver your chosen outcome.", "An audience plan, creative tests and a breakdown of spend and results.", "project-0"],
  ["Events and Brand Activations", "Bring the audience into the room.", "We plan launches and in-venue events, invite creators and capture the moments guests want to share.", "An event concept, creator guest list, running order and edits for social.", 11],
].map(([name, line, description, delivery, image]) => ({
  name: String(name), line, description, delivery, image: "/films/"+image+".jpg",
  slug: String(name).toLowerCase().replace(" and ", " ").replaceAll(" ", "-"),
}));

// Alayd Agency /campaigns/ and /case-studies/. Figures refer to the individual campaigns.
export const projects = [
  ["Morley’s × Heinz","morleys-heinz","1.4M+","organic views","Introduce a new fried chicken sauce to supermarket shoppers.","We put a familiar face from Morley’s chicken shops at the centre of the launch film and directed the campaign from concept to edit.","The film earned 80,000 likes and 6,000 shares. Supermarkets sold out in the first week."],
  ["Boom Battle Bar × Stevenage FC","boom-battle-bar-stevenage-fc","+23.4%","weekend bookings","Give local football fans a reason to visit Boom Battle Bar after the match.","We turned half-time into a live game of football pong. Fans played for prizes and discounts, and both partners shared highlights on social.","Weekend bookings rose across the football season."],
  ["Big Boys Kitchen","big-boys-kitchen","480K+","organic views","Take a Slough restaurant beyond its local following.","We partnered with boxing champion Artur Beterbiev and filmed his restaurant visit for a series of social edits.","Engagement climbed 17.7% as the footage reached an international audience."],
  ["Karaama Fragrances","karaama-fragrances","+13.2%","online revenue","Introduce the fragrance retailer to shoppers overseas.","We worked with Mo Vlogs and Abdu Rozik on creator stories about the fragrances, reaching into a combined following of over 20 million.","The international creator campaign lifted online revenue by 13.2%."],
  ["BRIM","brim","+7.9%","footfall","Launch two new London restaurants in Hammersmith and Dalston.","More than 50 creators took part in challenges at the openings and shared their experiences with followers.","Engagement rose 34.6% and visits increased across the national estate."],
  ["WatchSeeker UK","watchseeker-uk","10×","online revenue","Grow a luxury watch retailer’s audience on Instagram.","We developed an organic Instagram content plan around the interests of watch buyers and collectors.","Over twelve months the account grew from 12,200 to 23,900 followers and passed ten million profile visits."],
  ["Shazan’s","shazans","245K+","organic views","Bring Shazan’s halal counters to the attention of supermarket shoppers during Ramadan.","We produced five short videos for the Ramadan campaign.","The five videos reached more than 245,000 organic views. Sales rose 7.6% during Ramadan."],
].map(([name,slug,value,metric,brief,content,result], i) => ({
  name, slug, value, metric, brief, content, result,
  image: i === 5 ? "/films/project-6.png" : "/films/project-"+(i === 6 ? 5 : i)+".jpg",
}));

// Poster numbers are the existing local thumbnails for the supplied film links.
export const films = [
  [10,"e.l.f.","Launch event","853154073/444d89165e"],
  [12,"eBay","Remi × eBay","589375238/4aaf090ee0"],
  [15,"Fragrance du Bois","Lucius · Behind the scenes","1040068500/1a219e0c31"],
  [16,"David Morris","Behind the scenes","820804138/6670048d44"],
  [0,"Ray-Ban × Star Wars","Campaign film","1201002908/78f86f1505"],
  [1,"Lamborghini Urus","Watches & Wonders intro","1065903155/d7cf6c1874"],
  [2,"Watches & Wonders","Event film","814323040/53e4722701"],
  [3,"Range Rover","Marshall Range Rover","1163624666/02d9c7da8d"],
  [4,"Nike","Ad spot","1091716131/c210fdbc23"],
  [5,"White Fox","Lost Keys","1191085736/d727dc40a7"],
  [6,"YBS","Here for Every Stage · TVC","1226521655/ecd1a2b399"],
  [7,"Jord","Dubai vlog · Frame.io","https://f.io/Dgpf3afA"],
  [8,"Official Watches","Hong Kong","923684282/2c89f32803"],
  [9,"Matta","Cargill case study","1247994638/edbf115a82"],
  [11,"Samsung","Activation","924952479/9f20183b46"],
  [13,"Heartwood Pub","Euros promotion","951490272/4cbfe5e239"],
  [14,"Sherwin-Williams","Commercial","1246829894/1f372994f6"],
  [17,"Northern Monk","Teaser trailer","485544231/53169ce563"],
  [18,"Northern Monk","Christmas box","500421431/94c83ab09c"],
].map(([id,name,caption,source]) => {
  const link = String(source);
  const external = link.startsWith("https:");
  return {
    name, caption, image: "/films/"+id+".jpg",
    href: external ? link : "https://vimeo.com/"+link,
    player: external ? "" : "https://player.vimeo.com/video/"+link.replace("/", "?h="),
  };
});

export type Campaign = {
  name: string;
  category: string;
  study?: typeof projects[number];
  film?: typeof films[number];
  artwork?: string;
  logo?: string;
};

export const campaigns: Campaign[] = [
  {name:"Morley’s × Heinz", category:"Product launch", study:projects[0]},
  {name:"Boom Battle Bar × Stevenage FC", category:"Matchday activation", study:projects[1]},
  {name:"Shazan’s", category:"Ramadan campaign", study:projects[6]},
  {name:"e.l.f.", category:"Launch event", film:films[0]},
  {name:"Valvoline RRP", category:"Automotive", artwork:"valvoline"},
  {name:"Chelsea FC × Oly Autos", category:"Football & automotive", artwork:"chelsea", logo:"olyautos"},
  {name:"Taco Bell", category:"Food & drink", artwork:"taco", logo:"taco"},
  {name:"eBay", category:"Creator activation", film:films[1]},
  {name:"Tough Glove", category:"Workwear", artwork:"glove", logo:"tough-love"},
  {name:"Tesco × Morrisons", category:"Retail", artwork:"retail"},
  {name:"Cyberstaff", category:"Technology", artwork:"cyberstaff"},
];
