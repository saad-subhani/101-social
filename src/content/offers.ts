export const symbols = {
  calendar: "M3 5h18v16H3z M7 3v4m10-4v4M3 10h18M7 14h3m4 0h3M7 17h3",
  play: "M3 4h18v16H3z M10 9l5 3-5 3z M7 4v3m5-3v3m5-3v3",
  reply: "M21 11a9 8 0 0 1-9 8l-7 2 1-4a9 8 0 1 1 15-6Z M8 11h.1m4 0h.1m4 0h.1",
  growth: "M3 20h18M4 15l6-6 4 4 7-9m-7 0h7v7",
  lens: "M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0Zm-2 6 6 6",
  focus: "M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z",
  star: "M12 2Q12 12 22 12Q12 12 12 22Q12 12 2 12Q12 12 12 2ZM19 2v5m-2.5-2.5h5",
  people: "M14 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM2 21a8 7 0 0 1 16 0M17 5q6 3 0 6m1 3q4 1 4 6",
};

type Offer = [keyof typeof symbols, string, string, string, string];

export const team: Offer[] = [
  ["focus","Strategy & accounts","Before we plan a post, we ask what a good month looks like for your business. A full restaurant on a quiet night calls for a different plan than a national product launch.","Customer research · Planning · Reporting","project-1"],
  ["play","Creative & production","Directors, photographers and editors work from the same brief. On set, we capture the details that make the story yours, from the first pour to the reaction across the table.","Art direction · Film · Photography","14"],
  ["people","Talent & partnerships","We look at who a creator reaches, how they talk to their followers and where your brand fits into that conversation. Then we handle introductions, briefs and approvals.","Casting · Creator briefs · Events","12"],
  ["reply","Social & community","Once the work is live, we follow the questions people ask. A comment about a flavour might become a taste test. A string of booking questions might become a pinned guide.","Publishing · Community care · Insights","project-0"],
];

export const goals = [
  ["Awareness","people","Introduce the venue","Invite a local creator to film a first visit. Open with a moment viewers will want to send to their group chat, then show where to find you.","Local discovery","Reach among non-followers and shares"],
  ["Bookings","calendar","Fill a quiet night","Show a group what a Thursday booking includes. Put the price, available times and a direct booking link together in an Instagram Story.","Instagram Stories","Completed Thursday bookings from the link"],
  ["Return visits","reply","Give guests a reason to return","Let previous guests vote on the next challenge. Announce the winner in a Reel and offer returning players an early booking window.","Community polls","Repeat bookings for the new challenge"],
] as const;

export const offers: Record<string, Offer[]> = {
  "social-media-management": [
    ["calendar", "Content planning", "A new menu, a busy weekend, a quiet Tuesday. We turn what’s happening in your business into a calendar you can review before anything goes live.", "Monthly calendar · Shot lists · Approvals", "project-0"],
    ["play", "Publishing & edits", "One shoot can give you a TikTok kitchen tour, a Reel of the finished dish and a Story poll. We edit for each placement, write the captions and schedule the posts.", "Reels · TikToks · Stories · Carousels", "16"],
    ["reply", "Community care", "We answer everyday questions in your voice. We pass sensitive conversations to the right person on your team and turn recurring questions into ideas for future posts.", "Comment replies · Inbox triage · FAQs", "13"],
    ["growth", "Organic growth", "We compare watch time, saves and profile visits across formats. Each monthly review ends with a decision on which series to keep, change or retire.", "Performance report · Format tests · Next steps", "project-1"],
  ],
  "social-strategy": [
    ["lens","Audience research","We read reviews, comments and search questions to hear how people describe the problem your product solves.","Audience profiles · Customer questions","6"],
    ["focus","Channel selection","We compare what competitors publish with where your customers spend time, then give each channel a specific job.","Competitor review · Channel priorities","8"],
    ["calendar","Editorial planning","We build recurring series around buying decisions and set a practical cadence around your team’s time.","Content themes · Publishing plan","project-0"],
    ["growth","Measuring progress","We agree on the actions that matter and record your starting point before the first post goes live.","Baseline report · Review schedule","project-1"],
  ],
  "content-creation": [
    ["focus","Creative direction","We turn a product story into a treatment with a location, lighting references and a shot list.","Moodboard · Storyboard · Call sheet","14"],
    ["play","On set","Our crew films the hero sequence, close details and candid moments, leaving room for vertical and wide crops.","Video production · Photography","4"],
    ["star","Final edits","We test different openings in the edit, mix audio and make the story easy to follow with captions.","Short films · Stills · Platform exports","16"],
  ],
  "ai-content-production": [
    ["lens","Reference study","We document the product details that need to stay consistent, from the shape of a bottle to the lettering on its label.","Product references · Visual rules","project-0"],
    ["star","Scene development","We explore settings, light and camera angles in still frames before animating the selected direction.","Concept frames · Motion studies","10"],
    ["focus","Art direction","We review frames against your references, correct details in the edit and prepare each approved version for use.","Retouching · Final review · Exports","16"],
  ],
  "influencer-marketing": [
    ["people","Talent search","We review audience fit, comment quality and past partnerships to explain why each creator belongs on the shortlist.","Creator research · Talent shortlist","16"],
    ["reply","Partnerships","We agree fees, posting dates and usage rights, then give creators a brief with space for their own voice.","Outreach · Agreements · Briefs","15"],
    ["play","Campaign delivery","We coordinate reviews and release dates, then compare the response across creators and formats.","Approvals · Publishing · Results","6"],
  ],
  "paid-social-advertising": [
    ["focus","Campaign setup","We work back from the action you want people to take and check how it will be measured before spend begins.","Objectives · Audiences · Budget plan","project-0"],
    ["play","Creative testing","We vary one element at a time, from the opening shot to the offer, to see what moves viewers to act.","Hook variations · Copy tests","4"],
    ["growth","Spend review","We compare costs per outcome across ads and recommend where to increase spend or refresh the creative.","Budget changes · Cost reporting","9"],
  ],
  "events-brand-activations": [
    ["calendar","Event design","We plan the guest journey from arrival to the moment people take out their phones.","Concept · Running order · Venue plan","13"],
    ["people","Creator guests","We invite local voices and give each guest a role in the event, from hosting a challenge to filming a first look.","Guest list · Invitations · Creator briefs","10"],
    ["play","Live coverage","We capture reactions and behind-the-scenes footage, then edit highlights for people who couldn’t attend.","Stories · Recap film · Social edits","project-1"],
  ],
};

export const sampleWeek = [
  ["Mon", "instagram", "Story poll", "Which sauce comes back?", "Put two flavours to a vote. Save the replies for Friday’s launch video."],
  ["Tue", "tiktok", "Kitchen tour", "Before the doors open", "Follow the prep cook from the first delivery to the first order in 20 seconds."],
  ["Wed", "instagram", "Carousel", "Plan your visit", "Give each slide a job. Show the menu, the nearest station, opening hours and how to book."],
  ["Thu", "tiktok", "Comment reply", "Can I get it extra hot?", "Film the chef answering a customer question with a close-up of the spice mix."],
  ["Fri", "instagram", "Reel", "The winning sauce", "Open on the first pour, reveal Monday’s poll result and invite followers to try it this weekend."],
] as const;
