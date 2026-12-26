---
title: Toastmasters Distinguished Status
year: 2026
client: Toastmasters District 21 and District 227
category: Data Analytics
stack: [Python, JavaScript, GitHub Actions, GitHub Pages]
liveUrl: https://adrianwongstudio.github.io/tm-dcp/?d=21&lang=en
repoUrl: https://github.com/adrianwongstudio/tm-dcp
thumb: /media/toastmasters/dashboard-home.jpg
featured: true
hasCaseStudy: true
order: 2
teaser: >
  Toastmasters' official dashboard is hard to skim and buries what district
  leaders need. This one shows every club's progress on a single page, points
  to who needs help, and estimates the district's chance of finishing the year
  Distinguished. Built for Districts 21 and 227, it now covers every Toastmasters district.
  Anyone can also pull the data through a free API.
blocks:
  - chapterTitle: The problem
    image: /media/toastmasters/01-old-district-dashboard.png
    caption: District Dashboard — Toastmasters International
    body: >
      The official district dashboard doesn't display a club's points toward the
      Distinguished Club Program in any visual way. It's not the most readable at
      a glance. I was a District Leader in the past, so I knew the pain first-hand.


      [dashboards.toastmasters.org/District.aspx?id=21&hideclub=1](https://dashboards.toastmasters.org/District.aspx?id=21&hideclub=1)

  - image: /media/toastmasters/02-old-club-dashboard.png
    caption: Club Dashboard — Toastmasters International
    body: >
      District leaders had to click into every single club to see its score. Fine
      for one club at a time, terrible for reviewing an entire district on a call.


      [dashboards.toastmasters.org/ClubReport.aspx?id=05265003](https://dashboards.toastmasters.org/ClubReport.aspx?id=05265003)

  - chapterTitle: What was built
    image: /media/toastmasters/dashboard-home.jpg
    caption: Start with what you need
    body: >
      One page replaces the club-by-club clicking. The first screen asks what you need and takes you straight there: help a club this year, fix the weakest goal, find who is struggling or look up one club.

  - image: /media/toastmasters/dashboard-forecast.jpg
    caption: District 227's goals and forecast, December 2026
    body: >
      A district leader sees at once whether the district is on track, as a percentage, and which goal is most likely to hold it back.

      I built this forecast for District 227. Tested against three finished years, forecasts made at the end of November were right 83% of the time. The page says it's an estimate, not an official Toastmasters status. A forecast for each club is coming next.

  - chapterTitle: Knowing who to call
    image: /media/toastmasters/dashboard-deadlines.jpg
    caption: What closes next
    body: >
      Deadlines are listed with the number of clubs still short, so nobody has to remember the dates. One button downloads every club to Excel for area directors.

  - image: /media/toastmasters/dashboard-at-risk.jpg
    caption: Clubs that need a follow-up
    body: >
      Clubs with missing dues, officer lists or success plans are listed by name, as are clubs under eight members. The list is ready before the call starts.

  - image: /media/toastmasters/dashboard-goals.jpg
    caption: Goal completion, weakest goal first
    body: >
      The weakest goal is at the top, which is where support helps most. Five years of results beside it show whether the district is getting stronger.

  - chapterTitle: Looking up a club
    image: /media/toastmasters/dashboard-clubs.jpg
    caption: Every club in one table
    body: >
      One row per club: score, all ten goals, membership and trend. Sort it, search it or filter it by division.

  - image: /media/toastmasters/dashboard-club-detail.jpg
    caption: One club's record
    body: >
      Click a club to see what it has finished, what's left and when each goal is due. A district leader can go through it with the club on a call without opening half a dozen tabs.

  - image: /media/toastmasters/dashboard-climbed.jpg
    caption: Who climbed and who slipped
    body: >
      Two lists compare one year with the next, so it is clear who to congratulate and who to ask what changed.

  - image: /media/toastmasters/dashboard-map.jpg
    caption: Where the clubs are
    body: >
      A map with filters for day, time and membership helps find the clubs that need help, and the nearest ones that could give it.

  - chapterTitle: From one district to all of them
    body: >
      My first version covered District 21 only. It read one web page per club, per
      month, per year, which came to 13,560 downloads for a single district.


      I rebuilt it around a spreadsheet export that Toastmasters already publishes.
      Now 972 downloads cover six years of all 162 districts: the 94 that exist
      today and the 68 closed in the 2026–27 realignment.


      The rebuild also fixed a mistake. The old method had counted 82 clubs in
      District 21's 2023–24 results that belonged to other districts that year.


      The dashboard now updates itself every Sunday and can be read in seven languages.

  - chapterTitle: Use the data yourself
    image: /media/toastmasters/api-guide.jpg
    caption: The API guide
    body: >
      People can make API calls to get the data behind the dashboard into a spreadsheet,
      website or app of their own. It's free, with no key and no sign-up, and each request
      returns a JSON file. The guide has examples in JavaScript, Python, cURL and Google Sheets.


      [Read the API guide](https://adrianwongstudio.github.io/tm-dcp/api/)
---
